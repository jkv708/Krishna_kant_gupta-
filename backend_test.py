#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime
import base64

class LICAgentAPITester:
    def __init__(self, base_url="https://lic-trusted-advisor.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.admin_auth = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []
        
        # Test credentials
        self.admin_username = "admin"
        self.admin_password = "licagent2024"

    def log_result(self, test_name, passed, details="", endpoint=""):
        self.tests_run += 1
        if passed:
            self.tests_passed += 1
            print(f"✅ {test_name}")
        else:
            print(f"❌ {test_name} - {details}")
        
        self.test_results.append({
            "test_name": test_name,
            "endpoint": endpoint,
            "passed": passed,
            "details": details,
            "timestamp": datetime.now().isoformat()
        })

    def setup_admin_auth(self):
        """Setup Basic Auth for admin endpoints"""
        try:
            credentials = f"{self.admin_username}:{self.admin_password}"
            self.admin_auth = base64.b64encode(credentials.encode()).decode()
            return True
        except Exception as e:
            self.log_result("Admin Auth Setup", False, str(e))
            return False

    def test_root_endpoint(self):
        """Test root API endpoint"""
        try:
            response = requests.get(f"{self.api_url}/", timeout=10)
            if response.status_code == 200:
                data = response.json()
                if "LIC Agent API" in data.get("message", ""):
                    self.log_result("Root Endpoint", True, endpoint="/api/")
                    return True
                else:
                    self.log_result("Root Endpoint", False, "Unexpected response content", "/api/")
            else:
                self.log_result("Root Endpoint", False, f"Status: {response.status_code}", "/api/")
        except Exception as e:
            self.log_result("Root Endpoint", False, str(e), "/api/")
        return False

    def test_seed_data(self):
        """Test data seeding endpoint"""
        try:
            response = requests.post(f"{self.api_url}/seed", timeout=15)
            if response.status_code == 200:
                data = response.json()
                self.log_result("Seed Data", True, f"Message: {data.get('message', '')}", "/api/seed")
                return True
            else:
                self.log_result("Seed Data", False, f"Status: {response.status_code}", "/api/seed")
        except Exception as e:
            self.log_result("Seed Data", False, str(e), "/api/seed")
        return False

    def test_plans_endpoints(self):
        """Test plans related endpoints"""
        # Get all plans
        try:
            response = requests.get(f"{self.api_url}/plans", timeout=10)
            if response.status_code == 200:
                plans = response.json()
                if isinstance(plans, list) and len(plans) > 0:
                    self.log_result("Get All Plans", True, f"Found {len(plans)} plans", "/api/plans")
                    
                    # Test popular plans filter
                    response = requests.get(f"{self.api_url}/plans?popular_only=true", timeout=10)
                    if response.status_code == 200:
                        popular_plans = response.json()
                        self.log_result("Get Popular Plans", True, f"Found {len(popular_plans)} popular plans", "/api/plans?popular_only=true")
                    else:
                        self.log_result("Get Popular Plans", False, f"Status: {response.status_code}", "/api/plans?popular_only=true")
                    
                    # Test category filter
                    response = requests.get(f"{self.api_url}/plans?category=term", timeout=10)
                    if response.status_code == 200:
                        term_plans = response.json()
                        self.log_result("Get Term Plans", True, f"Found {len(term_plans)} term plans", "/api/plans?category=term")
                    else:
                        self.log_result("Get Term Plans", False, f"Status: {response.status_code}", "/api/plans?category=term")
                    
                    # Test individual plan fetch
                    if len(plans) > 0:
                        plan_id = plans[0]['id']
                        response = requests.get(f"{self.api_url}/plans/{plan_id}", timeout=10)
                        if response.status_code == 200:
                            plan = response.json()
                            if plan.get('id') == plan_id:
                                self.log_result("Get Individual Plan", True, f"Plan: {plan.get('name', '')}", f"/api/plans/{plan_id}")
                            else:
                                self.log_result("Get Individual Plan", False, "Plan ID mismatch", f"/api/plans/{plan_id}")
                        else:
                            self.log_result("Get Individual Plan", False, f"Status: {response.status_code}", f"/api/plans/{plan_id}")
                    
                    return True
                else:
                    self.log_result("Get All Plans", False, "No plans found or invalid response", "/api/plans")
            else:
                self.log_result("Get All Plans", False, f"Status: {response.status_code}", "/api/plans")
        except Exception as e:
            self.log_result("Get All Plans", False, str(e), "/api/plans")
        return False

    def test_leads_endpoints(self):
        """Test leads related endpoints"""
        # Create a test lead
        test_lead_data = {
            "full_name": "Test User",
            "phone": "9999999999",
            "email": "test@example.com",
            "city": "Test City",
            "interested_plan": "LIC Jeevan Anand",
            "message": "Test message for lead"
        }
        
        try:
            response = requests.post(f"{self.api_url}/leads", json=test_lead_data, timeout=10)
            if response.status_code == 200:
                lead = response.json()
                lead_id = lead.get('id')
                self.log_result("Create Lead", True, f"Lead ID: {lead_id}", "/api/leads")
                
                # Test getting leads (admin required)
                if self.admin_auth:
                    headers = {'Authorization': f'Basic {self.admin_auth}'}
                    response = requests.get(f"{self.api_url}/leads", headers=headers, timeout=10)
                    if response.status_code == 200:
                        leads = response.json()
                        self.log_result("Get Leads (Admin)", True, f"Found {len(leads)} leads", "/api/leads")
                        
                        # Test updating lead status
                        if lead_id:
                            update_data = {"status": "contacted"}
                            response = requests.put(f"{self.api_url}/leads/{lead_id}", json=update_data, headers=headers, timeout=10)
                            if response.status_code == 200:
                                self.log_result("Update Lead Status", True, "Status updated to contacted", f"/api/leads/{lead_id}")
                            else:
                                self.log_result("Update Lead Status", False, f"Status: {response.status_code}", f"/api/leads/{lead_id}")
                        
                        return True
                    else:
                        self.log_result("Get Leads (Admin)", False, f"Status: {response.status_code}", "/api/leads")
                else:
                    self.log_result("Get Leads (Admin)", False, "No admin auth", "/api/leads")
            else:
                self.log_result("Create Lead", False, f"Status: {response.status_code}", "/api/leads")
        except Exception as e:
            self.log_result("Create Lead", False, str(e), "/api/leads")
        return False

    def test_awards_endpoints(self):
        """Test awards related endpoints"""
        try:
            # Get awards (public)
            response = requests.get(f"{self.api_url}/awards", timeout=10)
            if response.status_code == 200:
                awards = response.json()
                self.log_result("Get Awards", True, f"Found {len(awards)} awards", "/api/awards")
                
                # Test creating award (admin required)
                if self.admin_auth:
                    headers = {'Authorization': f'Basic {self.admin_auth}'}
                    test_award = {
                        "title": "Test Award",
                        "issuing_authority": "Test Authority",
                        "year": 2024,
                        "description": "Test award description"
                    }
                    response = requests.post(f"{self.api_url}/awards", json=test_award, headers=headers, timeout=10)
                    if response.status_code == 200:
                        award = response.json()
                        award_id = award.get('id')
                        self.log_result("Create Award (Admin)", True, f"Award ID: {award_id}", "/api/awards")
                        return True
                    else:
                        self.log_result("Create Award (Admin)", False, f"Status: {response.status_code}", "/api/awards")
                else:
                    self.log_result("Create Award (Admin)", False, "No admin auth", "/api/awards")
                return True
            else:
                self.log_result("Get Awards", False, f"Status: {response.status_code}", "/api/awards")
        except Exception as e:
            self.log_result("Get Awards", False, str(e), "/api/awards")
        return False

    def test_testimonials_endpoints(self):
        """Test testimonials endpoints"""
        try:
            response = requests.get(f"{self.api_url}/testimonials", timeout=10)
            if response.status_code == 200:
                testimonials = response.json()
                self.log_result("Get Testimonials", True, f"Found {len(testimonials)} testimonials", "/api/testimonials")
                return True
            else:
                self.log_result("Get Testimonials", False, f"Status: {response.status_code}", "/api/testimonials")
        except Exception as e:
            self.log_result("Get Testimonials", False, str(e), "/api/testimonials")
        return False

    def test_blog_endpoints(self):
        """Test blog related endpoints"""
        try:
            # Get blog posts
            response = requests.get(f"{self.api_url}/blog", timeout=10)
            if response.status_code == 200:
                posts = response.json()
                self.log_result("Get Blog Posts", True, f"Found {len(posts)} blog posts", "/api/blog")
                
                # Test individual blog post
                if len(posts) > 0:
                    post_slug = posts[0].get('slug', '')
                    if post_slug:
                        response = requests.get(f"{self.api_url}/blog/{post_slug}", timeout=10)
                        if response.status_code == 200:
                            post = response.json()
                            self.log_result("Get Blog Post by Slug", True, f"Post: {post.get('title', '')}", f"/api/blog/{post_slug}")
                        else:
                            self.log_result("Get Blog Post by Slug", False, f"Status: {response.status_code}", f"/api/blog/{post_slug}")
                
                return True
            else:
                self.log_result("Get Blog Posts", False, f"Status: {response.status_code}", "/api/blog")
        except Exception as e:
            self.log_result("Get Blog Posts", False, str(e), "/api/blog")
        return False

    def test_agent_info_endpoints(self):
        """Test agent info endpoints"""
        try:
            # Get agent info (public)
            response = requests.get(f"{self.api_url}/agent-info", timeout=10)
            if response.status_code == 200:
                info = response.json()
                if info.get('name') and info.get('whatsapp'):
                    self.log_result("Get Agent Info", True, f"Agent: {info.get('name', '')}", "/api/agent-info")
                    
                    # Test updating agent info (admin required)
                    if self.admin_auth:
                        headers = {'Authorization': f'Basic {self.admin_auth}'}
                        update_data = {
                            "years_experience": 16,
                            "policies_served": 1001
                        }
                        response = requests.put(f"{self.api_url}/agent-info", json=update_data, headers=headers, timeout=10)
                        if response.status_code == 200:
                            self.log_result("Update Agent Info (Admin)", True, "Agent info updated", "/api/agent-info")
                        else:
                            self.log_result("Update Agent Info (Admin)", False, f"Status: {response.status_code}", "/api/agent-info")
                    
                    return True
                else:
                    self.log_result("Get Agent Info", False, "Missing required fields", "/api/agent-info")
            else:
                self.log_result("Get Agent Info", False, f"Status: {response.status_code}", "/api/agent-info")
        except Exception as e:
            self.log_result("Get Agent Info", False, str(e), "/api/agent-info")
        return False

    def run_all_tests(self):
        """Run all backend API tests"""
        print(f"🚀 Starting LIC Agent API Tests")
        print(f"📡 Backend URL: {self.base_url}")
        print("=" * 60)
        
        # Setup admin authentication
        self.setup_admin_auth()
        
        # Test all endpoints
        self.test_root_endpoint()
        self.test_seed_data()
        self.test_plans_endpoints()
        self.test_leads_endpoints()
        self.test_awards_endpoints()
        self.test_testimonials_endpoints()
        self.test_blog_endpoints()
        self.test_agent_info_endpoints()
        
        # Print summary
        print("=" * 60)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            failed_tests = [r for r in self.test_results if not r['passed']]
            print(f"❌ {len(failed_tests)} test(s) failed:")
            for test in failed_tests:
                print(f"   • {test['test_name']}: {test['details']}")
            return 1

def main():
    tester = LICAgentAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())
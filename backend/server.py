from fastapi import FastAPI, APIRouter, HTTPException, Depends, Query
from fastapi.security import HTTPBasic, HTTPBasicCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import secrets

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Basic auth for admin
security = HTTPBasic()
ADMIN_USERNAME = os.environ.get('ADMIN_USERNAME', 'admin')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'licagent2024')

def verify_admin(credentials: HTTPBasicCredentials = Depends(security)):
    correct_username = secrets.compare_digest(credentials.username, ADMIN_USERNAME)
    correct_password = secrets.compare_digest(credentials.password, ADMIN_PASSWORD)
    if not (correct_username and correct_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return credentials.username

# ==================== MODELS ====================

class Plan(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str  # term, endowment, money_back, child, pension, ulip
    short_description: str
    ideal_for: str
    key_benefits: List[str]
    eligibility: dict
    premium_options: List[str]
    maturity_benefits: str
    tax_benefits: str
    claim_process: str
    faqs: List[dict]
    image_url: Optional[str] = None
    is_popular: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class PlanCreate(BaseModel):
    name: str
    category: str
    short_description: str
    ideal_for: str
    key_benefits: List[str]
    eligibility: dict
    premium_options: List[str]
    maturity_benefits: str
    tax_benefits: str
    claim_process: str
    faqs: List[dict]
    image_url: Optional[str] = None
    is_popular: bool = False

class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    full_name: str
    phone: str
    email: Optional[str] = None
    city: Optional[str] = None
    interested_plan: Optional[str] = None
    message: Optional[str] = None
    status: str = "new"  # new, contacted, converted
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class LeadCreate(BaseModel):
    full_name: str
    phone: str
    email: Optional[str] = None
    city: Optional[str] = None
    interested_plan: Optional[str] = None
    message: Optional[str] = None

class LeadUpdate(BaseModel):
    status: str

class Award(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    issuing_authority: str
    year: int
    certificate_image: Optional[str] = None
    description: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AwardCreate(BaseModel):
    title: str
    issuing_authority: str
    year: int
    certificate_image: Optional[str] = None
    description: Optional[str] = None

class Testimonial(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    location: str
    content: str
    rating: int = 5
    plan_purchased: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TestimonialCreate(BaseModel):
    client_name: str
    location: str
    content: str
    rating: int = 5
    plan_purchased: Optional[str] = None

class BlogPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    slug: str
    content: str
    excerpt: str
    image_url: Optional[str] = None
    category: str
    is_published: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class BlogPostCreate(BaseModel):
    title: str
    slug: str
    content: str
    excerpt: str
    image_url: Optional[str] = None
    category: str
    is_published: bool = True

class AgentInfo(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = "agent_info"
    name: str
    whatsapp: str
    email: Optional[str] = None
    lic_code: Optional[str] = None
    years_experience: int = 10
    policies_served: int = 500
    claims_assisted: int = 100
    awards_count: int = 5
    about_text: str = ""
    mission: str = ""
    philosophy: str = ""
    photo_url: Optional[str] = None

class AgentInfoUpdate(BaseModel):
    name: Optional[str] = None
    whatsapp: Optional[str] = None
    email: Optional[str] = None
    lic_code: Optional[str] = None
    years_experience: Optional[int] = None
    policies_served: Optional[int] = None
    claims_assisted: Optional[int] = None
    awards_count: Optional[int] = None
    about_text: Optional[str] = None
    mission: Optional[str] = None
    philosophy: Optional[str] = None
    photo_url: Optional[str] = None

# ==================== HELPER FUNCTIONS ====================

def serialize_doc(doc):
    """Serialize MongoDB document for JSON response"""
    if doc is None:
        return None
    if 'created_at' in doc and isinstance(doc['created_at'], str):
        doc['created_at'] = datetime.fromisoformat(doc['created_at'].replace('Z', '+00:00'))
    return doc

# ==================== ROUTES ====================

@api_router.get("/")
async def root():
    return {"message": "LIC Agent API - Welcome!"}

# ----- Plans Routes -----
@api_router.get("/plans", response_model=List[Plan])
async def get_plans(category: Optional[str] = None, popular_only: bool = False):
    query = {}
    if category:
        query["category"] = category
    if popular_only:
        query["is_popular"] = True
    plans = await db.plans.find(query, {"_id": 0}).to_list(100)
    return [serialize_doc(p) for p in plans]

@api_router.get("/plans/{plan_id}", response_model=Plan)
async def get_plan(plan_id: str):
    plan = await db.plans.find_one({"id": plan_id}, {"_id": 0})
    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")
    return serialize_doc(plan)

@api_router.post("/plans", response_model=Plan)
async def create_plan(plan_data: PlanCreate, admin: str = Depends(verify_admin)):
    plan = Plan(**plan_data.model_dump())
    doc = plan.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.plans.insert_one(doc)
    return plan

@api_router.put("/plans/{plan_id}", response_model=Plan)
async def update_plan(plan_id: str, plan_data: PlanCreate, admin: str = Depends(verify_admin)):
    existing = await db.plans.find_one({"id": plan_id}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Plan not found")
    update_data = plan_data.model_dump()
    await db.plans.update_one({"id": plan_id}, {"$set": update_data})
    updated = await db.plans.find_one({"id": plan_id}, {"_id": 0})
    return serialize_doc(updated)

@api_router.delete("/plans/{plan_id}")
async def delete_plan(plan_id: str, admin: str = Depends(verify_admin)):
    result = await db.plans.delete_one({"id": plan_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Plan not found")
    return {"message": "Plan deleted"}

# ----- Leads Routes -----
@api_router.post("/leads", response_model=Lead)
async def create_lead(lead_data: LeadCreate):
    lead = Lead(**lead_data.model_dump())
    doc = lead.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.leads.insert_one(doc)
    return lead

@api_router.get("/leads", response_model=List[Lead])
async def get_leads(
    status: Optional[str] = None,
    plan: Optional[str] = None,
    admin: str = Depends(verify_admin)
):
    query = {}
    if status:
        query["status"] = status
    if plan:
        query["interested_plan"] = plan
    leads = await db.leads.find(query, {"_id": 0}).sort("created_at", -1).to_list(500)
    return [serialize_doc(lead) for lead in leads]

@api_router.put("/leads/{lead_id}", response_model=Lead)
async def update_lead(lead_id: str, lead_update: LeadUpdate, admin: str = Depends(verify_admin)):
    result = await db.leads.update_one({"id": lead_id}, {"$set": {"status": lead_update.status}})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    updated = await db.leads.find_one({"id": lead_id}, {"_id": 0})
    return serialize_doc(updated)

@api_router.delete("/leads/{lead_id}")
async def delete_lead(lead_id: str, admin: str = Depends(verify_admin)):
    result = await db.leads.delete_one({"id": lead_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    return {"message": "Lead deleted"}

# ----- Awards Routes -----
@api_router.get("/awards", response_model=List[Award])
async def get_awards():
    awards = await db.awards.find({}, {"_id": 0}).sort("year", -1).to_list(50)
    return [serialize_doc(a) for a in awards]

@api_router.post("/awards", response_model=Award)
async def create_award(award_data: AwardCreate, admin: str = Depends(verify_admin)):
    award = Award(**award_data.model_dump())
    doc = award.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.awards.insert_one(doc)
    return award

@api_router.put("/awards/{award_id}", response_model=Award)
async def update_award(award_id: str, award_data: AwardCreate, admin: str = Depends(verify_admin)):
    existing = await db.awards.find_one({"id": award_id}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Award not found")
    await db.awards.update_one({"id": award_id}, {"$set": award_data.model_dump()})
    updated = await db.awards.find_one({"id": award_id}, {"_id": 0})
    return serialize_doc(updated)

@api_router.delete("/awards/{award_id}")
async def delete_award(award_id: str, admin: str = Depends(verify_admin)):
    result = await db.awards.delete_one({"id": award_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Award not found")
    return {"message": "Award deleted"}

# ----- Testimonials Routes -----
@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    testimonials = await db.testimonials.find({}, {"_id": 0}).to_list(50)
    return [serialize_doc(t) for t in testimonials]

@api_router.post("/testimonials", response_model=Testimonial)
async def create_testimonial(testimonial_data: TestimonialCreate, admin: str = Depends(verify_admin)):
    testimonial = Testimonial(**testimonial_data.model_dump())
    doc = testimonial.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.testimonials.insert_one(doc)
    return testimonial

@api_router.delete("/testimonials/{testimonial_id}")
async def delete_testimonial(testimonial_id: str, admin: str = Depends(verify_admin)):
    result = await db.testimonials.delete_one({"id": testimonial_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    return {"message": "Testimonial deleted"}

# ----- Blog Routes -----
@api_router.get("/blog", response_model=List[BlogPost])
async def get_blog_posts(published_only: bool = True):
    query = {"is_published": True} if published_only else {}
    posts = await db.blog_posts.find(query, {"_id": 0}).sort("created_at", -1).to_list(50)
    return [serialize_doc(p) for p in posts]

@api_router.get("/blog/{slug}", response_model=BlogPost)
async def get_blog_post(slug: str):
    post = await db.blog_posts.find_one({"slug": slug}, {"_id": 0})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return serialize_doc(post)

@api_router.post("/blog", response_model=BlogPost)
async def create_blog_post(post_data: BlogPostCreate, admin: str = Depends(verify_admin)):
    post = BlogPost(**post_data.model_dump())
    doc = post.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.blog_posts.insert_one(doc)
    return post

@api_router.delete("/blog/{post_id}")
async def delete_blog_post(post_id: str, admin: str = Depends(verify_admin)):
    result = await db.blog_posts.delete_one({"id": post_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Post not found")
    return {"message": "Post deleted"}

# ----- Agent Info Routes -----
@api_router.get("/agent-info", response_model=AgentInfo)
async def get_agent_info():
    info = await db.agent_info.find_one({"id": "agent_info"}, {"_id": 0})
    if not info:
        # Return default agent info
        default_info = AgentInfo(
            name="KrishnaKant Gupta",
            whatsapp="+919977186988",
            email="",
            lic_code="",
            years_experience=15,
            policies_served=1000,
            claims_assisted=200,
            awards_count=10,
            about_text="With over 15 years of dedicated service in the life insurance industry, I have helped thousands of families secure their future through the right LIC policies.",
            mission="To provide personalized insurance solutions that protect your family's financial future.",
            philosophy="Insurance is not just a policy, it's a promise of security."
        )
        return default_info
    return serialize_doc(info)

@api_router.put("/agent-info", response_model=AgentInfo)
async def update_agent_info(info_update: AgentInfoUpdate, admin: str = Depends(verify_admin)):
    update_data = {k: v for k, v in info_update.model_dump().items() if v is not None}
    await db.agent_info.update_one(
        {"id": "agent_info"},
        {"$set": update_data},
        upsert=True
    )
    updated = await db.agent_info.find_one({"id": "agent_info"}, {"_id": 0})
    return serialize_doc(updated)

# ----- Seed Data Route -----
@api_router.post("/seed")
async def seed_data():
    """Seed the database with initial LIC plans data"""
    
    # Check if plans already exist
    existing_plans = await db.plans.count_documents({})
    if existing_plans > 0:
        return {"message": "Data already seeded"}
    
    plans_data = [
        {
            "id": str(uuid.uuid4()),
            "name": "LIC Jeevan Anand",
            "category": "endowment",
            "short_description": "A participating non-linked plan which offers financial protection during the policy term and extends life cover beyond maturity.",
            "ideal_for": "Individuals seeking life cover with savings",
            "key_benefits": [
                "Life cover continues after maturity",
                "Bonus additions throughout policy term",
                "Loan facility available",
                "Tax benefits under Section 80C"
            ],
            "eligibility": {"min_age": 18, "max_age": 50, "min_term": 15, "max_term": 35},
            "premium_options": ["Yearly", "Half-yearly", "Quarterly", "Monthly"],
            "maturity_benefits": "Sum Assured + Accumulated Bonus + Final Additional Bonus",
            "tax_benefits": "Premium paid qualifies for tax deduction under Section 80C. Maturity proceeds are tax-free under Section 10(10D).",
            "claim_process": "Submit claim form with policy document, death certificate (if applicable), and ID proof. Claims are typically processed within 30 days.",
            "faqs": [
                {"question": "What is the minimum sum assured?", "answer": "The minimum sum assured is Rs. 1,00,000."},
                {"question": "Can I take a loan against this policy?", "answer": "Yes, loan facility is available after 3 years of policy term."}
            ],
            "is_popular": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "LIC Tech Term",
            "category": "term",
            "short_description": "A pure protection plan offering high life cover at affordable premiums, available online.",
            "ideal_for": "Young professionals seeking high coverage at low cost",
            "key_benefits": [
                "High sum assured at low premium",
                "Optional riders available",
                "Online purchase convenience",
                "Premium waiver option"
            ],
            "eligibility": {"min_age": 18, "max_age": 65, "min_term": 10, "max_term": 40},
            "premium_options": ["Yearly", "Half-yearly", "Monthly"],
            "maturity_benefits": "This is a pure term plan - no maturity benefit. Death benefit is paid to nominee.",
            "tax_benefits": "Premium qualifies for tax deduction under Section 80C. Death benefit is tax-free.",
            "claim_process": "Nominee needs to submit claim form, death certificate, policy document, and ID proof.",
            "faqs": [
                {"question": "Is there any maturity benefit?", "answer": "No, this is a pure term plan providing only death benefit."},
                {"question": "Can I increase the sum assured later?", "answer": "No, sum assured remains fixed throughout the policy term."}
            ],
            "is_popular": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "LIC Jeevan Umang",
            "category": "endowment",
            "short_description": "A whole life plan providing financial support throughout life with survival benefits.",
            "ideal_for": "Those seeking lifelong protection with regular income",
            "key_benefits": [
                "8% of Sum Assured paid annually after premium payment term",
                "Whole life coverage",
                "Bonus additions",
                "Loan facility"
            ],
            "eligibility": {"min_age": 90, "max_age": 55, "min_term": 15, "max_term": 30},
            "premium_options": ["Yearly", "Half-yearly", "Quarterly", "Monthly"],
            "maturity_benefits": "Survival benefit of 8% of Basic Sum Assured payable annually. On death, Sum Assured + Bonus to nominee.",
            "tax_benefits": "Premium paid qualifies for tax deduction under Section 80C. Benefits are tax-free under Section 10(10D).",
            "claim_process": "Submit claim form with policy document and required proofs. Survival benefits are paid automatically.",
            "faqs": [
                {"question": "When do survival benefits start?", "answer": "Survival benefits start from the end of premium payment term."},
                {"question": "What happens on death?", "answer": "Nominee receives Sum Assured plus accumulated bonus."}
            ],
            "is_popular": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "LIC Jeevan Labh",
            "category": "endowment",
            "short_description": "A limited premium paying, non-linked, with-profits endowment plan.",
            "ideal_for": "Individuals wanting limited premium payment with long-term benefits",
            "key_benefits": [
                "Limited premium payment term",
                "Bonus additions",
                "Guaranteed additions",
                "Loan facility after 2 years"
            ],
            "eligibility": {"min_age": 8, "max_age": 59, "min_term": 16, "max_term": 25},
            "premium_options": ["Yearly", "Half-yearly", "Quarterly", "Monthly"],
            "maturity_benefits": "Sum Assured + Guaranteed Additions + Bonus + Final Additional Bonus",
            "tax_benefits": "Premium qualifies for Section 80C deduction. Maturity proceeds tax-free under Section 10(10D).",
            "claim_process": "Standard claim process with required documents.",
            "faqs": [
                {"question": "What is the premium payment term?", "answer": "Premium payment term is limited to 10, 13, or 16 years depending on policy term."},
                {"question": "What are guaranteed additions?", "answer": "Guaranteed additions are added to the policy at specified intervals."}
            ],
            "is_popular": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "LIC New Children's Money Back Plan",
            "category": "child",
            "short_description": "A plan designed to meet educational and other needs of growing children.",
            "ideal_for": "Parents planning for children's education and marriage",
            "key_benefits": [
                "Money back at regular intervals",
                "Risk cover from inception",
                "Premium waiver on parent's death",
                "Bonus additions"
            ],
            "eligibility": {"min_age": 0, "max_age": 12, "min_term": 25, "max_term": 25},
            "premium_options": ["Yearly", "Half-yearly", "Quarterly", "Monthly"],
            "maturity_benefits": "20% of SA at age 18, 20% at age 20, 20% at age 22, and 40% + Bonus at age 25",
            "tax_benefits": "Premium qualifies for Section 80C. All survival benefits and maturity amount are tax-free.",
            "claim_process": "Survival benefits are paid automatically. For claims, submit required documents.",
            "faqs": [
                {"question": "At what ages are money back benefits paid?", "answer": "20% each at ages 18, 20, 22 and 40% at maturity (age 25)."},
                {"question": "What if parent dies during policy term?", "answer": "Future premiums are waived and policy continues with full benefits."}
            ],
            "is_popular": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "LIC Jeevan Akshay VII",
            "category": "pension",
            "short_description": "An immediate annuity plan for guaranteed pension throughout life.",
            "ideal_for": "Retired individuals seeking guaranteed regular income",
            "key_benefits": [
                "Immediate pension starts",
                "Multiple annuity options",
                "Guaranteed pension for life",
                "Joint life option available"
            ],
            "eligibility": {"min_age": 30, "max_age": 85, "min_term": 0, "max_term": 0},
            "premium_options": ["Single Premium"],
            "maturity_benefits": "Pension continues throughout life. On death, purchase price returned to nominee (in certain options).",
            "tax_benefits": "Pension is taxable as per income tax slab. Investment qualifies for Section 80CCC deduction.",
            "claim_process": "Pension is paid automatically. On death, nominee submits claim with death certificate.",
            "faqs": [
                {"question": "When does pension start?", "answer": "Pension starts immediately from next month/quarter/year of purchase."},
                {"question": "Can spouse continue to receive pension?", "answer": "Yes, with Joint Life option, pension continues to spouse."}
            ],
            "is_popular": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "LIC SIIP (Systematic Investment Insurance Plan)",
            "category": "ulip",
            "short_description": "A unit linked plan combining investment with insurance protection.",
            "ideal_for": "Investors seeking market-linked returns with insurance cover",
            "key_benefits": [
                "Market-linked returns",
                "Life insurance cover",
                "Flexible fund options",
                "Partial withdrawal allowed"
            ],
            "eligibility": {"min_age": 18, "max_age": 60, "min_term": 10, "max_term": 20},
            "premium_options": ["Monthly"],
            "maturity_benefits": "Fund value at maturity including all bonuses and additions",
            "tax_benefits": "Premium qualifies for Section 80C. Maturity benefits tax-free under Section 10(10D) if conditions met.",
            "claim_process": "On maturity, fund value is automatically credited. For death claim, submit required documents.",
            "faqs": [
                {"question": "Can I switch between funds?", "answer": "Yes, limited free switches are allowed per year."},
                {"question": "What is the lock-in period?", "answer": "5 years lock-in period applies to ULIPs."}
            ],
            "is_popular": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "LIC Bima Jyoti",
            "category": "endowment",
            "short_description": "A single premium, non-linked, non-participating endowment plan with guaranteed returns.",
            "ideal_for": "Those with lump sum amount seeking guaranteed returns",
            "key_benefits": [
                "Single premium payment",
                "Guaranteed returns",
                "Life cover throughout term",
                "Loan facility available"
            ],
            "eligibility": {"min_age": 18, "max_age": 55, "min_term": 12, "max_term": 15},
            "premium_options": ["Single Premium"],
            "maturity_benefits": "Guaranteed Sum Assured on maturity with guaranteed additions",
            "tax_benefits": "Premium qualifies for Section 80C. Maturity benefits tax-free under Section 10(10D).",
            "claim_process": "Maturity amount is automatically paid. For claims, submit standard documents.",
            "faqs": [
                {"question": "What is the minimum premium?", "answer": "Minimum single premium is Rs. 1,00,000."},
                {"question": "Are the returns guaranteed?", "answer": "Yes, this plan offers guaranteed returns without market risk."}
            ],
            "is_popular": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "LIC New Money Back Plan - 25 Years",
            "category": "money_back",
            "short_description": "A participating plan providing money back at regular intervals along with life cover.",
            "ideal_for": "Individuals seeking periodic returns with life protection",
            "key_benefits": [
                "Money back every 5 years",
                "Life cover throughout term",
                "Bonus additions",
                "Loan facility"
            ],
            "eligibility": {"min_age": 13, "max_age": 45, "min_term": 25, "max_term": 25},
            "premium_options": ["Yearly", "Half-yearly", "Quarterly", "Monthly"],
            "maturity_benefits": "15% of SA at end of 5th, 10th, 15th, 20th year. 40% + Bonus at maturity.",
            "tax_benefits": "Premium qualifies for Section 80C. All survival and maturity benefits are tax-free.",
            "claim_process": "Survival benefits paid automatically. Submit claim form for death benefit.",
            "faqs": [
                {"question": "How much money back is received?", "answer": "15% of Sum Assured every 5 years, and 40% at maturity."},
                {"question": "Does the sum assured reduce after money back?", "answer": "No, full risk cover continues throughout the policy term."}
            ],
            "is_popular": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "LIC Saral Pension",
            "category": "pension",
            "short_description": "A standard immediate annuity plan with simple and transparent features.",
            "ideal_for": "Individuals looking for simple pension solution post-retirement",
            "key_benefits": [
                "Simple and standard product",
                "Guaranteed pension for life",
                "Return of purchase price on death",
                "Joint life option"
            ],
            "eligibility": {"min_age": 40, "max_age": 80, "min_term": 0, "max_term": 0},
            "premium_options": ["Single Premium"],
            "maturity_benefits": "Pension throughout life. 100% of purchase price returned to nominee on death.",
            "tax_benefits": "Investment qualifies for Section 80CCC. Pension is taxable as per applicable slab.",
            "claim_process": "Pension is automatic. On death, nominee receives purchase price with simple documentation.",
            "faqs": [
                {"question": "What is the minimum purchase price?", "answer": "Minimum purchase price is Rs. 1,00,000."},
                {"question": "Is the purchase price refundable?", "answer": "Yes, 100% of purchase price is returned to nominee on death."}
            ],
            "is_popular": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    # Insert plans
    await db.plans.insert_many(plans_data)
    
    # Seed testimonials
    testimonials_data = [
        {
            "id": str(uuid.uuid4()),
            "client_name": "Rajesh Kumar",
            "location": "Delhi",
            "content": "KrishnaKant ji helped me choose the right LIC plan for my family. His guidance during the claim process was invaluable. Highly recommended!",
            "rating": 5,
            "plan_purchased": "LIC Jeevan Anand",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "client_name": "Priya Sharma",
            "location": "Mumbai",
            "content": "Very professional and knowledgeable. Explained all policy details clearly and helped me with tax planning. Thank you for your excellent service!",
            "rating": 5,
            "plan_purchased": "LIC Tech Term",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "client_name": "Amit Verma",
            "location": "Bangalore",
            "content": "I was confused about which plan to choose for my child's education. KrishnaKant sir patiently explained all options and helped me make the right decision.",
            "rating": 5,
            "plan_purchased": "LIC New Children's Money Back Plan",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.testimonials.insert_many(testimonials_data)
    
    # Seed awards
    awards_data = [
        {
            "id": str(uuid.uuid4()),
            "title": "MDRT Member",
            "issuing_authority": "Million Dollar Round Table",
            "year": 2023,
            "description": "Achieved MDRT qualification for exceptional client service and professional excellence.",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Best Agent Award",
            "issuing_authority": "LIC of India",
            "year": 2022,
            "description": "Recognized as the best performing agent in the region for outstanding sales and service.",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Club Member",
            "issuing_authority": "LIC Chairman's Club",
            "year": 2021,
            "description": "Inducted into the prestigious LIC Chairman's Club for consistent high performance.",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.awards.insert_many(awards_data)
    
    # Seed blog posts
    blog_data = [
        {
            "id": str(uuid.uuid4()),
            "title": "Why Term Insurance is Essential for Every Family",
            "slug": "why-term-insurance-essential",
            "content": """Term insurance is the most affordable way to provide financial security to your family. Unlike other insurance plans, term insurance offers pure life cover without any savings component, making it extremely cost-effective.

**Key Benefits of Term Insurance:**

1. **High Coverage at Low Cost**: You can get coverage of Rs. 1 Crore at just Rs. 500-800 per month.

2. **Financial Security**: In case of unfortunate death, your family receives the sum assured to maintain their lifestyle.

3. **Debt Protection**: Cover your home loans, car loans, and other liabilities.

4. **Tax Benefits**: Premium paid qualifies for tax deduction under Section 80C.

**When Should You Buy Term Insurance?**

The best time to buy term insurance is as early as possible. The younger you are, the lower your premium will be. A 25-year-old can get the same coverage at almost half the premium compared to a 35-year-old.

**How Much Cover Do You Need?**

A good rule of thumb is to have coverage of 10-15 times your annual income. This ensures your family can maintain their lifestyle and meet future goals like children's education and marriage.""",
            "excerpt": "Term insurance is the most affordable way to provide financial security to your family. Learn why every family needs term insurance.",
            "category": "Insurance Basics",
            "is_published": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Tax Saving with Life Insurance: A Complete Guide",
            "slug": "tax-saving-life-insurance-guide",
            "content": """Life insurance is not just about protection - it's also a powerful tax-saving tool. Here's how you can maximize your tax benefits through life insurance.

**Section 80C Benefits:**

Premium paid for life insurance policies qualifies for tax deduction under Section 80C up to Rs. 1.5 lakhs per year. This includes:
- Traditional endowment plans
- Term insurance
- ULIPs
- Pension plans

**Section 10(10D) Benefits:**

The maturity proceeds or death benefit received from a life insurance policy is completely tax-free under Section 10(10D), provided:
- Premium paid is less than 10% of sum assured
- Policy is held for minimum required period

**Section 80CCC for Pension Plans:**

Contribution to pension plans like LIC Jeevan Akshay qualifies for additional deduction under Section 80CCC within the overall limit of Section 80C.

**Smart Tax Planning Tips:**

1. Start your policy early in the financial year
2. Choose annual premium payment for convenience
3. Keep premium receipts safely for ITR filing
4. Consider the premium amount in your overall 80C planning""",
            "excerpt": "Learn how to maximize tax savings through life insurance under Section 80C, 10(10D), and more.",
            "category": "Tax Planning",
            "is_published": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Planning for Your Child's Future: Best LIC Plans",
            "slug": "child-future-planning-lic",
            "content": """Every parent dreams of giving their child the best education and a secure future. LIC offers several plans specifically designed for children's needs.

**Why Plan Early?**

Starting early has multiple advantages:
- Lower premiums due to younger age
- More time for money to grow
- Covers education at different stages
- Premium waiver benefit protects child's future

**Best LIC Plans for Children:**

1. **LIC New Children's Money Back Plan**
   - Money back at ages 18, 20, 22, and 25
   - Perfect for education milestones
   - Premium waiver on parent's death

2. **LIC Jeevan Tarun**
   - Survival benefits from age 20-24
   - Covers higher education and career start

3. **LIC Jeevan Labh**
   - Limited premium payment
   - Good for long-term wealth creation

**How Much to Save?**

Consider these future costs:
- School education: Rs. 10-20 lakhs
- College education: Rs. 15-30 lakhs
- Higher studies abroad: Rs. 50 lakhs - 1 crore
- Marriage: Rs. 20-50 lakhs

Start a systematic investment plan to build this corpus over time.""",
            "excerpt": "Discover the best LIC plans for securing your child's education and future milestones.",
            "category": "Child Planning",
            "is_published": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    await db.blog_posts.insert_many(blog_data)
    
    # Seed agent info
    agent_info = {
        "id": "agent_info",
        "name": "KrishnaKant Gupta",
        "whatsapp": "+919977186988",
        "email": "",
        "lic_code": "",
        "years_experience": 15,
        "policies_served": 1000,
        "claims_assisted": 200,
        "awards_count": 10,
        "about_text": "With over 15 years of dedicated service in the life insurance industry, I have helped thousands of families secure their future through the right LIC policies. My approach is simple - understand your needs first, then recommend the best solution.",
        "mission": "To provide personalized insurance solutions that protect your family's financial future and help you achieve your life goals.",
        "philosophy": "Insurance is not just a policy, it's a promise of security. I believe in building long-term relationships based on trust and transparency."
    }
    await db.agent_info.insert_one(agent_info)
    
    return {"message": "Data seeded successfully", "plans": len(plans_data), "testimonials": len(testimonials_data), "awards": len(awards_data), "blog_posts": len(blog_data)}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

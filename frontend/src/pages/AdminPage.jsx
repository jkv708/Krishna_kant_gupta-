import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import { 
  Users, 
  Award, 
  FileText, 
  Settings,
  Trash2,
  Check,
  Phone,
  Mail,
  Calendar,
  Download,
  RefreshCw,
  LogIn,
  Lock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [authHeader, setAuthHeader] = useState("");
  const [leads, setLeads] = useState([]);
  const [awards, setAwards] = useState([]);
  const [agentInfo, setAgentInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("leads");

  // New award form
  const [newAward, setNewAward] = useState({
    title: "",
    issuing_authority: "",
    year: new Date().getFullYear(),
    description: "",
    certificate_image: ""
  });

  const handleLogin = () => {
    if (!credentials.username || !credentials.password) {
      toast.error("Please enter username and password");
      return;
    }
    const basicAuth = btoa(`${credentials.username}:${credentials.password}`);
    setAuthHeader(`Basic ${basicAuth}`);
    setIsAuthenticated(true);
    toast.success("Logged in successfully");
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const config = { headers: { Authorization: authHeader } };
      const [leadsRes, awardsRes, agentRes] = await Promise.all([
        axios.get(`${API}/leads`, config),
        axios.get(`${API}/awards`),
        axios.get(`${API}/agent-info`),
      ]);
      setLeads(leadsRes.data);
      setAwards(awardsRes.data);
      setAgentInfo(agentRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      if (error.response?.status === 401) {
        setIsAuthenticated(false);
        toast.error("Session expired. Please login again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const updateLeadStatus = async (leadId, status) => {
    try {
      const config = { headers: { Authorization: authHeader } };
      await axios.put(`${API}/leads/${leadId}`, { status }, config);
      setLeads(leads.map(l => l.id === leadId ? { ...l, status } : l));
      toast.success("Lead status updated");
    } catch (error) {
      toast.error("Failed to update lead");
    }
  };

  const deleteLead = async (leadId) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) return;
    try {
      const config = { headers: { Authorization: authHeader } };
      await axios.delete(`${API}/leads/${leadId}`, config);
      setLeads(leads.filter(l => l.id !== leadId));
      toast.success("Lead deleted");
    } catch (error) {
      toast.error("Failed to delete lead");
    }
  };

  const addAward = async () => {
    if (!newAward.title || !newAward.issuing_authority) {
      toast.error("Please fill in required fields");
      return;
    }
    try {
      const config = { headers: { Authorization: authHeader } };
      const response = await axios.post(`${API}/awards`, newAward, config);
      setAwards([response.data, ...awards]);
      setNewAward({
        title: "",
        issuing_authority: "",
        year: new Date().getFullYear(),
        description: "",
        certificate_image: ""
      });
      toast.success("Award added successfully");
    } catch (error) {
      toast.error("Failed to add award");
    }
  };

  const deleteAward = async (awardId) => {
    if (!window.confirm("Are you sure you want to delete this award?")) return;
    try {
      const config = { headers: { Authorization: authHeader } };
      await axios.delete(`${API}/awards/${awardId}`, config);
      setAwards(awards.filter(a => a.id !== awardId));
      toast.success("Award deleted");
    } catch (error) {
      toast.error("Failed to delete award");
    }
  };

  const updateAgentInfo = async (updates) => {
    try {
      const config = { headers: { Authorization: authHeader } };
      const response = await axios.put(`${API}/agent-info`, updates, config);
      setAgentInfo(response.data);
      toast.success("Profile updated");
    } catch (error) {
      toast.error("Failed to update profile");
    }
  };

  const downloadLeadsCSV = () => {
    const headers = ["Name", "Phone", "Email", "City", "Plan", "Message", "Status", "Date"];
    const rows = leads.map(lead => [
      lead.full_name,
      lead.phone,
      lead.email || "",
      lead.city || "",
      lead.interested_plan || "",
      lead.message || "",
      lead.status,
      new Date(lead.created_at).toLocaleDateString()
    ]);
    
    const csvContent = [headers, ...rows].map(row => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status) => {
    const styles = {
      new: "bg-blue-100 text-blue-700",
      contacted: "bg-yellow-100 text-yellow-700",
      converted: "bg-green-100 text-green-700"
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status] || styles.new}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4" data-testid="admin-login">
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h1 
              className="text-2xl font-bold text-gray-900"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              Admin Login
            </h1>
            <p className="text-gray-500 text-sm mt-2">
              Enter your credentials to access the dashboard
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                placeholder="Enter username"
                className="mt-1"
                data-testid="admin-username"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                placeholder="Enter password"
                className="mt-1"
                data-testid="admin-password"
              />
            </div>
            <Button 
              onClick={handleLogin}
              className="w-full rounded-full gap-2"
              data-testid="admin-login-btn"
            >
              <LogIn className="w-4 h-4" />
              Login
            </Button>
          </div>

          <p className="text-xs text-gray-400 text-center mt-6">
            Default: admin / licagent2024
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100" data-testid="admin-dashboard">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <h1 
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              Admin Dashboard
            </h1>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={fetchData}
                className="gap-2"
                data-testid="refresh-btn"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setIsAuthenticated(false)}
                data-testid="logout-btn"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="leads" className="gap-2">
              <Users className="w-4 h-4" />
              Leads ({leads.length})
            </TabsTrigger>
            <TabsTrigger value="awards" className="gap-2">
              <Award className="w-4 h-4" />
              Awards
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2">
              <Settings className="w-4 h-4" />
              Profile
            </TabsTrigger>
          </TabsList>

          {/* Leads Tab */}
          <TabsContent value="leads">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-semibold text-gray-900">Lead Inquiries</h2>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={downloadLeadsCSV}
                  className="gap-2"
                  data-testid="download-csv-btn"
                >
                  <Download className="w-4 h-4" />
                  Download CSV
                </Button>
              </div>

              {leads.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Name</th>
                        <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Contact</th>
                        <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Plan Interest</th>
                        <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Status</th>
                        <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Date</th>
                        <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads.map((lead) => (
                        <tr key={lead.id} className="border-b border-gray-50 hover:bg-slate-50/50">
                          <td className="px-4 py-3">
                            <p className="font-medium text-gray-900">{lead.full_name}</p>
                            {lead.city && <p className="text-xs text-gray-500">{lead.city}</p>}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-col gap-1">
                              <a href={`tel:${lead.phone}`} className="text-sm text-primary hover:underline flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                {lead.phone}
                              </a>
                              {lead.email && (
                                <a href={`mailto:${lead.email}`} className="text-xs text-gray-500 hover:underline flex items-center gap-1">
                                  <Mail className="w-3 h-3" />
                                  {lead.email}
                                </a>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <p className="text-sm text-gray-700">{lead.interested_plan || "General"}</p>
                            {lead.message && (
                              <p className="text-xs text-gray-400 truncate max-w-[150px]" title={lead.message}>
                                {lead.message}
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <Select
                              value={lead.status}
                              onValueChange={(value) => updateLeadStatus(lead.id, value)}
                            >
                              <SelectTrigger className="w-[120px] h-8">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="new">New</SelectItem>
                                <SelectItem value="contacted">Contacted</SelectItem>
                                <SelectItem value="converted">Converted</SelectItem>
                              </SelectContent>
                            </Select>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Calendar className="w-3 h-3" />
                              {formatDate(lead.created_at)}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <a
                                href={`https://wa.me/${lead.phone.replace(/\D/g, '')}?text=Hi ${lead.full_name}, thank you for your inquiry about ${lead.interested_plan || 'LIC plans'}.`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20"
                                title="WhatsApp"
                              >
                                <Phone className="w-4 h-4" />
                              </a>
                              <button
                                onClick={() => deleteLead(lead.id)}
                                className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-100"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-12 text-center">
                  <Users className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">No leads yet</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Awards Tab */}
          <TabsContent value="awards">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Add Award Form */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4">Add New Award</h3>
                <div className="space-y-4">
                  <div>
                    <Label>Award Title *</Label>
                    <Input
                      value={newAward.title}
                      onChange={(e) => setNewAward({ ...newAward, title: e.target.value })}
                      placeholder="e.g., MDRT Member"
                      className="mt-1"
                      data-testid="award-title-input"
                    />
                  </div>
                  <div>
                    <Label>Issuing Authority *</Label>
                    <Input
                      value={newAward.issuing_authority}
                      onChange={(e) => setNewAward({ ...newAward, issuing_authority: e.target.value })}
                      placeholder="e.g., LIC of India"
                      className="mt-1"
                      data-testid="award-authority-input"
                    />
                  </div>
                  <div>
                    <Label>Year</Label>
                    <Input
                      type="number"
                      value={newAward.year}
                      onChange={(e) => setNewAward({ ...newAward, year: parseInt(e.target.value) })}
                      className="mt-1"
                      data-testid="award-year-input"
                    />
                  </div>
                  <div>
                    <Label>Description</Label>
                    <Textarea
                      value={newAward.description}
                      onChange={(e) => setNewAward({ ...newAward, description: e.target.value })}
                      placeholder="Brief description..."
                      className="mt-1"
                      rows={3}
                      data-testid="award-description-input"
                    />
                  </div>
                  <Button 
                    onClick={addAward}
                    className="w-full rounded-full"
                    data-testid="add-award-btn"
                  >
                    Add Award
                  </Button>
                </div>
              </div>

              {/* Awards List */}
              <div className="lg:col-span-2 space-y-4">
                <h3 className="font-semibold text-gray-900">Existing Awards</h3>
                {awards.length > 0 ? (
                  awards.map((award) => (
                    <div key={award.id} className="bg-white rounded-xl p-4 shadow-sm flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">{award.title}</h4>
                        <p className="text-sm text-primary">{award.issuing_authority}</p>
                        <p className="text-xs text-gray-500 mt-1">{award.year}</p>
                        {award.description && (
                          <p className="text-sm text-gray-600 mt-2">{award.description}</p>
                        )}
                      </div>
                      <button
                        onClick={() => deleteAward(award.id)}
                        className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="bg-white rounded-xl p-8 text-center">
                    <Award className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500">No awards added yet</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="bg-white rounded-xl p-6 shadow-sm max-w-2xl">
              <h3 className="font-semibold text-gray-900 mb-6">Agent Profile</h3>
              {agentInfo && (
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label>Name</Label>
                      <Input
                        value={agentInfo.name}
                        onChange={(e) => setAgentInfo({ ...agentInfo, name: e.target.value })}
                        className="mt-1"
                        data-testid="profile-name-input"
                      />
                    </div>
                    <div>
                      <Label>WhatsApp Number</Label>
                      <Input
                        value={agentInfo.whatsapp}
                        onChange={(e) => setAgentInfo({ ...agentInfo, whatsapp: e.target.value })}
                        className="mt-1"
                        data-testid="profile-whatsapp-input"
                      />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input
                        value={agentInfo.email || ""}
                        onChange={(e) => setAgentInfo({ ...agentInfo, email: e.target.value })}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>LIC Code</Label>
                      <Input
                        value={agentInfo.lic_code || ""}
                        onChange={(e) => setAgentInfo({ ...agentInfo, lic_code: e.target.value })}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-4 gap-4">
                    <div>
                      <Label>Years Experience</Label>
                      <Input
                        type="number"
                        value={agentInfo.years_experience}
                        onChange={(e) => setAgentInfo({ ...agentInfo, years_experience: parseInt(e.target.value) })}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>Policies Served</Label>
                      <Input
                        type="number"
                        value={agentInfo.policies_served}
                        onChange={(e) => setAgentInfo({ ...agentInfo, policies_served: parseInt(e.target.value) })}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>Claims Assisted</Label>
                      <Input
                        type="number"
                        value={agentInfo.claims_assisted}
                        onChange={(e) => setAgentInfo({ ...agentInfo, claims_assisted: parseInt(e.target.value) })}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>Awards Count</Label>
                      <Input
                        type="number"
                        value={agentInfo.awards_count}
                        onChange={(e) => setAgentInfo({ ...agentInfo, awards_count: parseInt(e.target.value) })}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div>
                    <Label>About Text</Label>
                    <Textarea
                      value={agentInfo.about_text || ""}
                      onChange={(e) => setAgentInfo({ ...agentInfo, about_text: e.target.value })}
                      className="mt-1"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label>Mission Statement</Label>
                    <Textarea
                      value={agentInfo.mission || ""}
                      onChange={(e) => setAgentInfo({ ...agentInfo, mission: e.target.value })}
                      className="mt-1"
                      rows={2}
                    />
                  </div>
                  <div>
                    <Label>Philosophy</Label>
                    <Textarea
                      value={agentInfo.philosophy || ""}
                      onChange={(e) => setAgentInfo({ ...agentInfo, philosophy: e.target.value })}
                      className="mt-1"
                      rows={2}
                    />
                  </div>
                  <Button 
                    onClick={() => updateAgentInfo(agentInfo)}
                    className="rounded-full"
                    data-testid="save-profile-btn"
                  >
                    Save Changes
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPage;

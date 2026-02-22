import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import { 
  Send, 
  Phone, 
  MessageCircle, 
  MapPin,
  Clock,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ContactPage = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
    city: "",
    interested_plan: "",
    message: "",
  });

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await axios.get(`${API}/plans`);
        setPlans(response.data);
      } catch (error) {
        console.error("Error fetching plans:", error);
      }
    };
    fetchPlans();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlanChange = (value) => {
    setFormData((prev) => ({ ...prev, interested_plan: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.full_name || !formData.phone) {
      toast.error("Please fill in required fields (Name and Phone)");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API}/leads`, formData);
      setSubmitted(true);
      toast.success("Thank you! Your inquiry has been submitted. I will contact you soon.");
      setFormData({
        full_name: "",
        phone: "",
        email: "",
        city: "",
        interested_plan: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Something went wrong. Please try again or contact via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50" data-testid="contact-page">
      {/* Header */}
      <section className="hero-gradient text-white py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              Get in Touch
            </h1>
            <p className="text-lg text-white/90">
              Have questions about LIC plans? Want a free consultation? 
              I'm here to help you make the right decision for your family's future.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
                <h2 
                  className="text-2xl font-bold text-gray-900 mb-6"
                  style={{ fontFamily: 'Merriweather, serif' }}
                >
                  Send an Inquiry
                </h2>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Thank You!
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Your inquiry has been received. I will contact you within 24 hours.
                    </p>
                    <Button 
                      onClick={() => setSubmitted(false)}
                      variant="outline"
                      className="rounded-full"
                    >
                      Submit Another Inquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="full_name" className="text-gray-700">
                          Full Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="full_name"
                          name="full_name"
                          value={formData.full_name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                          required
                          className="mt-1"
                          data-testid="input-full-name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-gray-700">
                          Phone Number <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Enter your phone number"
                          required
                          className="mt-1"
                          data-testid="input-phone"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email" className="text-gray-700">
                          Email (Optional)
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          className="mt-1"
                          data-testid="input-email"
                        />
                      </div>
                      <div>
                        <Label htmlFor="city" className="text-gray-700">
                          City (Optional)
                        </Label>
                        <Input
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="Enter your city"
                          className="mt-1"
                          data-testid="input-city"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="interested_plan" className="text-gray-700">
                        Interested Plan (Optional)
                      </Label>
                      <Select onValueChange={handlePlanChange} value={formData.interested_plan}>
                        <SelectTrigger className="mt-1" data-testid="select-plan">
                          <SelectValue placeholder="Select a plan" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General Inquiry</SelectItem>
                          {plans.map((plan) => (
                            <SelectItem key={plan.id} value={plan.name}>
                              {plan.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-gray-700">
                        Message (Optional)
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your requirements..."
                        rows={4}
                        className="mt-1"
                        data-testid="input-message"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto rounded-full px-8 gap-2"
                      data-testid="submit-btn"
                    >
                      {loading ? (
                        "Submitting..."
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit Inquiry
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Quick Contact */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 
                  className="text-lg font-bold text-gray-900 mb-4"
                  style={{ fontFamily: 'Merriweather, serif' }}
                >
                  Quick Contact
                </h3>
                <div className="space-y-4">
                  <a
                    href="https://wa.me/919977186988?text=Hi%2C%20I%20have%20a%20query%20about%20LIC%20plans"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-colors"
                    data-testid="contact-whatsapp"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">WhatsApp</p>
                      <p className="text-sm text-gray-500">+91 99771 86988</p>
                    </div>
                  </a>

                  <a
                    href="tel:+919977186988"
                    className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors"
                    data-testid="contact-phone"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Call Directly</p>
                      <p className="text-sm text-gray-500">+91 99771 86988</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Office Hours */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 
                  className="text-lg font-bold text-gray-900 mb-4"
                  style={{ fontFamily: 'Merriweather, serif' }}
                >
                  Availability
                </h3>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Mon - Sat</p>
                    <p className="text-sm text-gray-500">9:00 AM - 8:00 PM</p>
                    <p className="text-xs text-gray-400 mt-1">
                      Sunday by appointment
                    </p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 
                  className="text-lg font-bold text-gray-900 mb-4"
                  style={{ fontFamily: 'Merriweather, serif' }}
                >
                  Location
                </h3>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Service Area</p>
                    <p className="text-sm text-gray-500">
                      Pan India (Online consultations available)
                    </p>
                  </div>
                </div>
              </div>

              {/* Response Time */}
              <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
                <p className="text-sm text-green-800">
                  <strong>Quick Response:</strong> I typically respond to all 
                  inquiries within 2-4 hours during business hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { 
  ArrowLeft, 
  CheckCircle, 
  Phone, 
  MessageCircle,
  Users,
  Calendar,
  IndianRupee,
  FileCheck,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const categoryColors = {
  term: { bg: "bg-red-50", text: "text-red-700" },
  endowment: { bg: "bg-blue-50", text: "text-blue-700" },
  money_back: { bg: "bg-green-50", text: "text-green-700" },
  child: { bg: "bg-purple-50", text: "text-purple-700" },
  pension: { bg: "bg-orange-50", text: "text-orange-700" },
  ulip: { bg: "bg-cyan-50", text: "text-cyan-700" },
};

const categoryLabels = {
  term: "Term Plan",
  endowment: "Endowment",
  money_back: "Money Back",
  child: "Child Plan",
  pension: "Pension",
  ulip: "ULIP",
};

const PlanDetailPage = () => {
  const { planId } = useParams();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlan = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`${API}/plans/${planId}`);
        setPlan(response.data);
      } catch (err) {
        setError("Plan not found");
        console.error("Error fetching plan:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlan();
  }, [planId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="container-custom py-16">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-32 mb-8"></div>
            <div className="h-12 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="h-64 bg-gray-200 rounded-xl"></div>
                <div className="h-64 bg-gray-200 rounded-xl"></div>
              </div>
              <div className="h-96 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !plan) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Plan Not Found</h2>
          <p className="text-gray-600 mb-6">The plan you're looking for doesn't exist.</p>
          <Link to="/plans">
            <Button className="rounded-full gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Plans
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const colors = categoryColors[plan.category] || categoryColors.endowment;
  const whatsappNumber = "919977186988";
  const whatsappMessage = encodeURIComponent(
    `Hi, I'm interested in ${plan.name}. Please share details.`
  );

  return (
    <div className="min-h-screen bg-slate-50" data-testid="plan-detail-page">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="container-custom py-4">
          <Link 
            to="/plans" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
            data-testid="back-to-plans-link"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Plans
          </Link>
        </div>
      </div>

      {/* Header */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="container-custom">
          <span className={`inline-block px-4 py-1 text-sm font-semibold rounded-full bg-white/20 mb-4`}>
            {categoryLabels[plan.category]}
          </span>
          <h1 
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: 'Merriweather, serif' }}
            data-testid="plan-name"
          >
            {plan.name}
          </h1>
          <p className="text-lg text-white/90 max-w-3xl">
            {plan.short_description}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Ideal For */}
              <div className="bg-white rounded-xl p-6 shadow-sm" data-testid="ideal-for-section">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <h2 
                    className="text-xl font-bold text-gray-900"
                    style={{ fontFamily: 'Merriweather, serif' }}
                  >
                    Ideal For
                  </h2>
                </div>
                <p className="text-gray-600">{plan.ideal_for}</p>
              </div>

              {/* Key Benefits */}
              <div className="bg-white rounded-xl p-6 shadow-sm" data-testid="benefits-section">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <h2 
                    className="text-xl font-bold text-gray-900"
                    style={{ fontFamily: 'Merriweather, serif' }}
                  >
                    Key Benefits
                  </h2>
                </div>
                <ul className="space-y-3">
                  {plan.key_benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Eligibility */}
              <div className="bg-white rounded-xl p-6 shadow-sm" data-testid="eligibility-section">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 
                    className="text-xl font-bold text-gray-900"
                    style={{ fontFamily: 'Merriweather, serif' }}
                  >
                    Eligibility
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-1">Entry Age</p>
                    <p className="font-semibold text-gray-900">
                      {plan.eligibility.min_age} - {plan.eligibility.max_age} years
                    </p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-1">Policy Term</p>
                    <p className="font-semibold text-gray-900">
                      {plan.eligibility.min_term === 0 
                        ? "Single Premium / Immediate"
                        : `${plan.eligibility.min_term} - ${plan.eligibility.max_term} years`
                      }
                    </p>
                  </div>
                </div>
              </div>

              {/* Premium Options */}
              <div className="bg-white rounded-xl p-6 shadow-sm" data-testid="premium-section">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <IndianRupee className="w-5 h-5 text-amber-600" />
                  </div>
                  <h2 
                    className="text-xl font-bold text-gray-900"
                    style={{ fontFamily: 'Merriweather, serif' }}
                  >
                    Premium Payment Options
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {plan.premium_options.map((option, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-slate-100 text-gray-700 rounded-full text-sm font-medium"
                    >
                      {option}
                    </span>
                  ))}
                </div>
              </div>

              {/* Maturity Benefits */}
              <div className="bg-white rounded-xl p-6 shadow-sm" data-testid="maturity-section">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                    <FileCheck className="w-5 h-5 text-purple-600" />
                  </div>
                  <h2 
                    className="text-xl font-bold text-gray-900"
                    style={{ fontFamily: 'Merriweather, serif' }}
                  >
                    Maturity Benefits
                  </h2>
                </div>
                <p className="text-gray-600 leading-relaxed">{plan.maturity_benefits}</p>
              </div>

              {/* Tax Benefits */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100" data-testid="tax-section">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <IndianRupee className="w-5 h-5 text-green-600" />
                  </div>
                  <h2 
                    className="text-xl font-bold text-gray-900"
                    style={{ fontFamily: 'Merriweather, serif' }}
                  >
                    Tax Benefits
                  </h2>
                </div>
                <p className="text-gray-700 leading-relaxed">{plan.tax_benefits}</p>
              </div>

              {/* Claim Process */}
              <div className="bg-white rounded-xl p-6 shadow-sm" data-testid="claim-section">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                    <FileCheck className="w-5 h-5 text-slate-600" />
                  </div>
                  <h2 
                    className="text-xl font-bold text-gray-900"
                    style={{ fontFamily: 'Merriweather, serif' }}
                  >
                    Claim Process
                  </h2>
                </div>
                <p className="text-gray-600 leading-relaxed">{plan.claim_process}</p>
              </div>

              {/* FAQs */}
              {plan.faqs && plan.faqs.length > 0 && (
                <div className="bg-white rounded-xl p-6 shadow-sm" data-testid="faq-section">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <HelpCircle className="w-5 h-5 text-blue-600" />
                    </div>
                    <h2 
                      className="text-xl font-bold text-gray-900"
                      style={{ fontFamily: 'Merriweather, serif' }}
                    >
                      Frequently Asked Questions
                    </h2>
                  </div>
                  <Accordion type="single" collapsible className="space-y-2">
                    {plan.faqs.map((faq, index) => (
                      <AccordionItem 
                        key={index} 
                        value={`faq-${index}`}
                        className="border border-gray-100 rounded-lg px-4"
                      >
                        <AccordionTrigger className="text-left font-medium text-gray-900 hover:no-underline py-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600 pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* CTA Card */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100" data-testid="cta-card">
                  <h3 
                    className="text-lg font-bold text-gray-900 mb-2"
                    style={{ fontFamily: 'Merriweather, serif' }}
                  >
                    Interested in this plan?
                  </h3>
                  <p className="text-gray-600 text-sm mb-6">
                    Get personalized guidance and find out if this plan is right for you.
                  </p>
                  
                  <div className="space-y-3">
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                      data-testid="detail-whatsapp-btn"
                    >
                      <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] rounded-full gap-2">
                        <MessageCircle className="w-5 h-5" />
                        Chat on WhatsApp
                      </Button>
                    </a>
                    <a
                      href="tel:+919977186988"
                      className="block"
                      data-testid="detail-call-btn"
                    >
                      <Button variant="outline" className="w-full rounded-full gap-2 border-primary text-primary">
                        <Phone className="w-5 h-5" />
                        Call Now
                      </Button>
                    </a>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="bg-slate-50 rounded-xl p-6" data-testid="quick-info">
                  <h4 className="font-semibold text-gray-900 mb-4">Quick Info</h4>
                  <ul className="space-y-3 text-sm">
                    <li className="flex justify-between">
                      <span className="text-gray-500">Category</span>
                      <span className="font-medium text-gray-900">
                        {categoryLabels[plan.category]}
                      </span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-500">Entry Age</span>
                      <span className="font-medium text-gray-900">
                        {plan.eligibility.min_age}-{plan.eligibility.max_age} yrs
                      </span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-500">Term</span>
                      <span className="font-medium text-gray-900">
                        {plan.eligibility.min_term === 0 
                          ? "Immediate"
                          : `${plan.eligibility.min_term}-${plan.eligibility.max_term} yrs`
                        }
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Disclaimer */}
                <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                  <p className="text-xs text-amber-800 leading-relaxed">
                    <strong>Note:</strong> The information provided is for general guidance. 
                    Please refer to the official LIC policy document for complete terms and conditions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PlanDetailPage;

import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { 
  ArrowRight, 
  Shield, 
  Users, 
  Briefcase, 
  Award,
  Phone,
  ChevronRight,
  IndianRupee,
  HeartHandshake,
  FileCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import PlanCard from "@/components/PlanCard";
import TestimonialCard from "@/components/TestimonialCard";
import AnimatedCounter from "@/components/AnimatedCounter";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const HomePage = () => {
  const [popularPlans, setPopularPlans] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [agentInfo, setAgentInfo] = useState(null);
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [plansVisible, setPlansVisible] = useState(false);
  const plansSectionRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [plansRes, testimonialsRes, agentRes, awardsRes] = await Promise.all([
          axios.get(`${API}/plans?popular_only=true`),
          axios.get(`${API}/testimonials`),
          axios.get(`${API}/agent-info`),
          axios.get(`${API}/awards`),
        ]);
        setPopularPlans(plansRes.data);
        setTestimonials(testimonialsRes.data);
        setAgentInfo(agentRes.data);
        setAwards(awardsRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Plans section visibility observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setPlansVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (plansSectionRef.current) {
      observer.observe(plansSectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Briefcase, value: agentInfo?.years_experience || 15, label: "Years Experience", suffix: "+" },
    { icon: Users, value: agentInfo?.policies_served || 1000, label: "Policies Served", suffix: "+" },
    { icon: FileCheck, value: agentInfo?.claims_assisted || 200, label: "Claims Assisted", suffix: "+" },
    { icon: Award, value: agentInfo?.awards_count || 10, label: "Awards Received", suffix: "" },
  ];

  const whyChooseMe = [
    {
      icon: HeartHandshake,
      title: "Personalized Advice",
      description: "Get customized insurance solutions based on your unique needs and financial goals."
    },
    {
      icon: FileCheck,
      title: "Claim Assistance",
      description: "Complete support during the claim process to ensure smooth and quick settlement."
    },
    {
      icon: IndianRupee,
      title: "Tax Planning Help",
      description: "Expert guidance on maximizing tax benefits under Section 80C and 10(10D)."
    },
    {
      icon: Shield,
      title: "Long-term Relationship",
      description: "Not just a one-time transaction, I build lasting relationships with my clients."
    },
  ];

  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <section className="hero-gradient text-white relative overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 section-pattern"></div>
        </div>
        
        <div className="container-custom py-12 sm:py-16 md:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="animate-fade-in text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-4 sm:mb-6">
                <Shield className="w-4 h-4 text-amber-400" />
                <span className="text-xs sm:text-sm font-medium">Trusted LIC Agent</span>
              </div>
              
              <h1 
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6"
                style={{ fontFamily: 'Merriweather, serif' }}
              >
                Secure Your Future with{" "}
                <span className="text-amber-400">Trusted</span> LIC Guidance
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Get personalized insurance solutions from an experienced LIC agent. 
                I help families choose the right plans for their financial security.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <Link to="/plans">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto bg-white text-primary hover:bg-gray-100 rounded-full px-6 sm:px-8 gap-2 font-semibold"
                    data-testid="hero-explore-plans-btn"
                  >
                    Explore Plans
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <a
                  href="https://wa.me/919977186988?text=Hi%2C%20I%20want%20to%20know%20about%20LIC%20plans"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full px-6 sm:px-8 gap-2 font-semibold"
                    data-testid="hero-whatsapp-btn"
                  >
                    <Phone className="w-5 h-5" />
                    Chat on WhatsApp
                  </Button>
                </a>
              </div>
            </div>
            
            <div className="hidden lg:block animate-fade-in animate-delay-200">
              <div className="relative">
                <div className="absolute -inset-4 bg-white/10 rounded-3xl blur-xl"></div>
                <img
                  src="https://images.pexels.com/photos/13636086/pexels-photo-13636086.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="Happy Indian Family"
                  className="relative rounded-2xl shadow-2xl w-full object-cover"
                  style={{ maxHeight: '500px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section with Animated Counters */}
      <section className="bg-white py-8 md:py-12 border-b border-gray-100" data-testid="stats-section">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-3 sm:p-4 md:p-6 rounded-xl bg-slate-50 hover:bg-white hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                data-testid={`stat-${index}`}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-3 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary" style={{ fontFamily: 'Merriweather, serif' }}>
                  <AnimatedCounter end={stat.value} duration={2000} suffix={stat.suffix} />
                </div>
                <p className="text-gray-600 text-xs sm:text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Plans Section with Staggered Animation */}
      <section 
        ref={plansSectionRef}
        className="py-12 sm:py-16 md:py-24 section-light" 
        data-testid="popular-plans-section"
      >
        <div className="container-custom">
          <div className="text-center mb-8 sm:mb-12">
            <span className="inline-block px-3 sm:px-4 py-1 bg-primary/10 text-primary text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">
              Most Chosen
            </span>
            <h2 
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              Popular LIC Plans
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-4">
              Discover the most popular insurance plans that provide comprehensive coverage 
              and excellent returns for your family's future.
            </p>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded w-24 mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
                  <div className="h-20 bg-gray-200 rounded mb-4"></div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {popularPlans.slice(0, 6).map((plan, index) => (
                <div
                  key={plan.id}
                  className={`transform transition-all duration-700 ${
                    plansVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ 
                    transitionDelay: plansVisible ? `${index * 150}ms` : '0ms'
                  }}
                >
                  <PlanCard plan={plan} />
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-8 sm:mt-10">
            <Link to="/plans">
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full gap-2 border-primary text-primary hover:bg-primary/5"
                data-testid="view-all-plans-btn"
              >
                View All Plans
                <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Me Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-white" data-testid="why-choose-section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-block px-3 sm:px-4 py-1 bg-amber-100 text-amber-700 text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">
                Your Trusted Partner
              </span>
              <h2 
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6"
                style={{ fontFamily: 'Merriweather, serif' }}
              >
                Why Choose Me as Your LIC Agent?
              </h2>
              <p className="text-gray-600 text-sm sm:text-base mb-6 sm:mb-8 leading-relaxed">
                With over {agentInfo?.years_experience || 15} years of experience, I provide 
                personalized guidance to help you make informed decisions about your family's 
                financial security.
              </p>

              <div className="space-y-3 sm:space-y-4">
                {whyChooseMe.map((item, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl hover:bg-slate-50 transition-all duration-300 group"
                    data-testid={`why-choose-${index}`}
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-xs sm:text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <div className="absolute -inset-4 bg-primary/5 rounded-3xl hidden sm:block"></div>
              <img
                src="https://images.pexels.com/photos/7580764/pexels-photo-7580764.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Professional Insurance Agent"
                className="relative rounded-2xl shadow-lg w-full object-cover"
                style={{ maxHeight: '500px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section className="py-12 sm:py-16 md:py-24 section-light" data-testid="testimonials-section">
          <div className="container-custom">
            <div className="text-center mb-8 sm:mb-12">
              <span className="inline-block px-3 sm:px-4 py-1 bg-primary/10 text-primary text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">
                Client Stories
              </span>
              <h2 
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4"
                style={{ fontFamily: 'Merriweather, serif' }}
              >
                What My Clients Say
              </h2>
              <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
                Real experiences from families I've helped secure their future.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Awards Preview Section */}
      {awards.length > 0 && (
        <section className="py-12 sm:py-16 md:py-24 bg-white" data-testid="awards-preview-section">
          <div className="container-custom">
            <div className="bg-gradient-to-br from-primary to-blue-700 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 section-pattern"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
                <div className="text-center md:text-left">
                  <h2 
                    className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4"
                    style={{ fontFamily: 'Merriweather, serif' }}
                  >
                    Recognized for Excellence
                  </h2>
                  <p className="text-white/90 text-sm sm:text-base max-w-lg">
                    Awarded for outstanding service and performance in the life insurance industry.
                  </p>
                  <div className="flex flex-wrap gap-2 sm:gap-4 mt-4 sm:mt-6 justify-center md:justify-start">
                    {awards.slice(0, 3).map((award) => (
                      <div 
                        key={award.id}
                        className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full"
                      >
                        <Award className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" />
                        <span className="text-xs sm:text-sm font-medium">{award.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Link to="/awards">
                  <Button 
                    size="lg" 
                    className="bg-white text-primary hover:bg-gray-100 rounded-full px-6 sm:px-8 gap-2"
                    data-testid="view-awards-btn"
                  >
                    View All Awards
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-slate-900 text-white" data-testid="cta-section">
        <div className="container-custom text-center px-4">
          <h2 
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6"
            style={{ fontFamily: 'Merriweather, serif' }}
          >
            Ready to Secure Your Family's Future?
          </h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto mb-6 sm:mb-8">
            Get in touch today for a free consultation. Let me help you choose the right 
            LIC plan that fits your needs and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <a
              href="https://wa.me/919977186988?text=Hi%2C%20I%20want%20a%20free%20consultation%20about%20LIC%20plans"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full px-6 sm:px-8 gap-2"
                data-testid="cta-whatsapp-btn"
              >
                <Phone className="w-5 h-5" />
                Free Consultation on WhatsApp
              </Button>
            </a>
            <Link to="/contact">
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto rounded-full px-6 sm:px-8 border-white text-white hover:bg-white hover:text-slate-900"
                data-testid="cta-contact-btn"
              >
                Send Inquiry
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

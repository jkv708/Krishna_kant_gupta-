import { useState, useEffect } from "react";
import axios from "axios";
import { 
  User, 
  Shield, 
  Target, 
  Heart, 
  Briefcase,
  Award,
  Users,
  Phone,
  MessageCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AboutPage = () => {
  const [agentInfo, setAgentInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAgentInfo = async () => {
      try {
        const response = await axios.get(`${API}/agent-info`);
        setAgentInfo(response.data);
      } catch (error) {
        console.error("Error fetching agent info:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAgentInfo();
  }, []);

  const highlights = [
    { icon: Briefcase, label: "Years Experience", value: agentInfo?.years_experience || 15 },
    { icon: Users, label: "Families Served", value: agentInfo?.policies_served || 1000 },
    { icon: Shield, label: "Claims Assisted", value: agentInfo?.claims_assisted || 200 },
    { icon: Award, label: "Awards Received", value: agentInfo?.awards_count || 10 },
  ];

  return (
    <div className="min-h-screen bg-slate-50" data-testid="about-page">
      {/* Header */}
      <section className="hero-gradient text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1 bg-white/10 rounded-full text-sm font-medium mb-6">
                About Me
              </span>
              <h1 
                className="text-4xl md:text-5xl font-bold mb-6"
                style={{ fontFamily: 'Merriweather, serif' }}
              >
                {agentInfo?.name || "KrishnaKant Gupta"}
              </h1>
              <p className="text-xl text-white/90 mb-4">
                Trusted LIC Agent & Financial Advisor
              </p>
              {agentInfo?.lic_code && (
                <p className="text-white/70 text-sm">
                  LIC Agency Code: {agentInfo.lic_code}
                </p>
              )}
            </div>
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-white/10 rounded-3xl blur-xl"></div>
                <img
                  src="https://images.pexels.com/photos/7580764/pexels-photo-7580764.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="KrishnaKant Gupta"
                  className="relative w-80 h-80 rounded-2xl object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-8 border-b border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <div key={index} className="text-center p-4">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-bold text-primary">{item.value}+</p>
                <p className="text-sm text-gray-500">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* Experience */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <h2 
                  className="text-2xl md:text-3xl font-bold text-gray-900"
                  style={{ fontFamily: 'Merriweather, serif' }}
                >
                  My Journey
                </h2>
              </div>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
                <p className="text-gray-600 leading-relaxed text-lg">
                  {agentInfo?.about_text || 
                    `With over 15 years of dedicated service in the life insurance industry, 
                    I have helped thousands of families secure their future through the right 
                    LIC policies. My journey began with a simple belief - everyone deserves 
                    financial security and peace of mind.`
                  }
                </p>
                <p className="text-gray-600 leading-relaxed text-lg mt-4">
                  Starting my career in 2009, I have witnessed how the right insurance 
                  plan can transform lives during difficult times. This has only strengthened 
                  my commitment to provide honest, personalized advice to each client.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h2 
                  className="text-2xl md:text-3xl font-bold text-gray-900"
                  style={{ fontFamily: 'Merriweather, serif' }}
                >
                  My Mission
                </h2>
              </div>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
                <p className="text-gray-600 leading-relaxed text-lg">
                  {agentInfo?.mission ||
                    `To provide personalized insurance solutions that protect your family's 
                    financial future and help you achieve your life goals. I believe in 
                    understanding each client's unique needs before recommending any plan.`
                  }
                </p>
              </div>
            </div>

            {/* Philosophy */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h2 
                  className="text-2xl md:text-3xl font-bold text-gray-900"
                  style={{ fontFamily: 'Merriweather, serif' }}
                >
                  My Philosophy
                </h2>
              </div>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
                <blockquote className="text-xl md:text-2xl text-gray-700 italic leading-relaxed border-l-4 border-primary pl-6">
                  "{agentInfo?.philosophy ||
                    `Insurance is not just a policy, it's a promise of security. 
                    I believe in building long-term relationships based on trust and transparency.`
                  }"
                </blockquote>
              </div>
            </div>

            {/* Approach */}
            <div className="mb-12">
              <h2 
                className="text-2xl md:text-3xl font-bold text-gray-900 mb-6"
                style={{ fontFamily: 'Merriweather, serif' }}
              >
                My Approach
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Listen First",
                    description: "I take time to understand your financial goals, family situation, and concerns before suggesting any plan."
                  },
                  {
                    title: "Educate & Advise",
                    description: "I explain all options clearly, helping you make an informed decision without any pressure."
                  },
                  {
                    title: "Long-term Support",
                    description: "My relationship with clients doesn't end with policy issuance. I'm here for claims, renewals, and any queries."
                  }
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <span className="text-primary font-bold">{index + 1}</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-primary">
        <div className="container-custom text-center">
          <h2 
            className="text-2xl md:text-3xl font-bold text-white mb-4"
            style={{ fontFamily: 'Merriweather, serif' }}
          >
            Let's Discuss Your Insurance Needs
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            I'm here to help you find the right insurance solution. 
            Get in touch for a free, no-obligation consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919977186988?text=Hi%2C%20I%20want%20to%20discuss%20my%20insurance%20needs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                size="lg" 
                className="bg-[#25D366] hover:bg-[#128C7E] rounded-full gap-2"
                data-testid="about-whatsapp-btn"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Me
              </Button>
            </a>
            <a href="tel:+919977186988">
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full gap-2 border-white text-white hover:bg-white hover:text-primary"
                data-testid="about-call-btn"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;

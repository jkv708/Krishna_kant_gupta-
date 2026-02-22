import { useState, useEffect } from "react";
import axios from "axios";
import { Award, Trophy, Star, Calendar } from "lucide-react";
import AwardCard from "@/components/AwardCard";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AwardsPage = () => {
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAwards = async () => {
      try {
        const response = await axios.get(`${API}/awards`);
        setAwards(response.data);
      } catch (error) {
        console.error("Error fetching awards:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAwards();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50" data-testid="awards-page">
      {/* Header */}
      <section className="hero-gradient text-white py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <span className="text-amber-300 font-medium">Recognition & Achievements</span>
            </div>
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              Awards & Achievements
            </h1>
            <p className="text-lg text-white/90">
              Recognized for excellence in service, dedication, and outstanding performance 
              in the life insurance industry.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-8 border-b border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Trophy, label: "Total Awards", value: awards.length || "10+" },
              { icon: Star, label: "Years of Excellence", value: "15+" },
              { icon: Award, label: "MDRT Qualifications", value: "5+" },
              { icon: Calendar, label: "Club Memberships", value: "Multiple" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-amber-100 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-amber-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards List */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          {loading ? (
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                  <div className="flex gap-4">
                    <div className="w-14 h-14 bg-gray-200 rounded-xl"></div>
                    <div className="flex-1">
                      <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : awards.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {awards.map((award) => (
                <AwardCard key={award.id} award={award} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-100 flex items-center justify-center">
                <Award className="w-8 h-8 text-amber-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Awards Coming Soon
              </h3>
              <p className="text-gray-600">
                Check back later for a showcase of achievements and recognitions.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Additional Recognition */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 
              className="text-2xl md:text-3xl font-bold text-gray-900 mb-6"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              Committed to Excellence
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              These awards represent not just individual achievement, but a commitment 
              to providing the best possible service to my clients. Every recognition 
              motivates me to continue helping families secure their financial future 
              with the right insurance solutions.
            </p>
            
            <div className="bg-primary/5 rounded-2xl p-8">
              <div className="flex flex-wrap justify-center gap-6">
                {[
                  "LIC Chairman's Club",
                  "MDRT Member",
                  "Best Agent Award",
                  "Top Performer",
                ].map((badge, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm"
                  >
                    <Star className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-medium text-gray-700">{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AwardsPage;

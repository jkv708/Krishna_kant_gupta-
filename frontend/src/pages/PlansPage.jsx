import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PlanCard from "@/components/PlanCard";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const categories = [
  { id: "all", label: "All Plans" },
  { id: "term", label: "Term Plans" },
  { id: "endowment", label: "Endowment Plans" },
  { id: "money_back", label: "Money Back Plans" },
  { id: "child", label: "Child Plans" },
  { id: "pension", label: "Pension Plans" },
  { id: "ulip", label: "ULIPs" },
];

const PlansPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all"
  );

  useEffect(() => {
    const fetchPlans = async () => {
      setLoading(true);
      try {
        const categoryParam = selectedCategory !== "all" ? `?category=${selectedCategory}` : "";
        const response = await axios.get(`${API}/plans${categoryParam}`);
        setPlans(response.data);
      } catch (error) {
        console.error("Error fetching plans:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, [selectedCategory]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", categoryId);
    }
    setSearchParams(searchParams);
  };

  const filteredPlans = plans.filter((plan) =>
    plan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    plan.short_description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50" data-testid="plans-page">
      {/* Header */}
      <section className="hero-gradient text-white py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              LIC Insurance Plans
            </h1>
            <p className="text-lg text-white/90 mb-8">
              Explore our comprehensive range of life insurance plans designed to 
              protect your family and secure their future.
            </p>

            {/* Search */}
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search plans..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 h-12 rounded-full bg-white text-gray-900 border-0 shadow-lg"
                data-testid="plans-search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                  data-testid="clear-search-btn"
                >
                  <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-6 bg-white border-b border-gray-100 sticky top-16 md:top-20 z-30">
        <div className="container-custom">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => handleCategoryChange(category.id)}
                className={`rounded-full whitespace-nowrap ${
                  selectedCategory === category.id
                    ? "bg-primary text-white"
                    : "border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
                }`}
                data-testid={`category-btn-${category.id}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Grid */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded w-24 mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
                  <div className="h-20 bg-gray-200 rounded mb-4"></div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : filteredPlans.length > 0 ? (
            <>
              <p className="text-gray-600 mb-6" data-testid="plans-count">
                Showing {filteredPlans.length} plan{filteredPlans.length !== 1 ? "s" : ""}
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlans.map((plan) => (
                  <PlanCard key={plan.id} plan={plan} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No plans found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-custom">
          <div className="bg-primary/5 rounded-2xl p-8 md:p-12 text-center">
            <h2 
              className="text-2xl md:text-3xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              Need Help Choosing the Right Plan?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-6">
              I can help you find the perfect insurance plan based on your needs, 
              budget, and future goals. Get in touch for personalized guidance.
            </p>
            <a
              href="https://wa.me/919977186988?text=Hi%2C%20I%20need%20help%20choosing%20the%20right%20LIC%20plan"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                size="lg" 
                className="bg-[#25D366] hover:bg-[#128C7E] rounded-full gap-2"
                data-testid="plans-cta-whatsapp"
              >
                Get Free Guidance on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PlansPage;

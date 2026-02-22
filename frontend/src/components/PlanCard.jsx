import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const categoryColors = {
  term: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
  endowment: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  money_back: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
  child: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
  pension: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200" },
  ulip: { bg: "bg-cyan-50", text: "text-cyan-700", border: "border-cyan-200" },
};

const categoryLabels = {
  term: "Term Plan",
  endowment: "Endowment",
  money_back: "Money Back",
  child: "Child Plan",
  pension: "Pension",
  ulip: "ULIP",
};

const PlanCard = ({ plan }) => {
  const colors = categoryColors[plan.category] || categoryColors.endowment;
  const whatsappNumber = "919977186988";
  const whatsappMessage = encodeURIComponent(
    `Hi, I'm interested in ${plan.name}. Please share details.`
  );

  return (
    <div 
      className="bg-white rounded-xl border border-gray-100 p-6 flex flex-col h-full card-hover"
      data-testid={`plan-card-${plan.id}`}
    >
      {/* Category Badge */}
      <div className="mb-4">
        <span
          className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${colors.bg} ${colors.text}`}
        >
          {categoryLabels[plan.category]}
        </span>
      </div>

      {/* Plan Name */}
      <h3 
        className="text-xl font-bold text-gray-900 mb-2"
        style={{ fontFamily: 'Merriweather, serif' }}
      >
        {plan.name}
      </h3>

      {/* Ideal For */}
      <p className="text-sm text-primary font-medium mb-3">
        Ideal for: {plan.ideal_for}
      </p>

      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
        {plan.short_description}
      </p>

      {/* Key Benefit Highlight */}
      {plan.key_benefits && plan.key_benefits.length > 0 && (
        <div className={`${colors.bg} ${colors.border} border rounded-lg p-3 mb-4`}>
          <p className={`text-sm font-medium ${colors.text}`}>
            {plan.key_benefits[0]}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-2 mt-auto">
        <Link to={`/plans/${plan.id}`} className="flex-1">
          <Button 
            variant="outline" 
            className="w-full rounded-full gap-2 border-primary text-primary hover:bg-primary/5"
            data-testid={`plan-details-btn-${plan.id}`}
          >
            View Details
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
        <a
          href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1"
          data-testid={`plan-whatsapp-btn-${plan.id}`}
        >
          <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] rounded-full gap-2">
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </Button>
        </a>
      </div>
    </div>
  );
};

export default PlanCard;

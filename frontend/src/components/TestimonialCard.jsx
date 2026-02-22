import { Star, Quote } from "lucide-react";

const TestimonialCard = ({ testimonial }) => {
  return (
    <div 
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative"
      data-testid={`testimonial-card-${testimonial.id}`}
    >
      {/* Quote Icon */}
      <div className="absolute -top-3 left-6">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
          <Quote className="w-4 h-4 text-white" />
        </div>
      </div>

      {/* Rating Stars */}
      <div className="flex gap-1 mb-4 mt-2">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < testimonial.rating
                ? "fill-amber-400 text-amber-400"
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
      </div>

      {/* Content */}
      <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">
        "{testimonial.content}"
      </p>

      {/* Client Info */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-primary font-bold text-sm">
            {testimonial.client_name.charAt(0)}
          </span>
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-sm">
            {testimonial.client_name}
          </p>
          <p className="text-xs text-gray-500">
            {testimonial.location}
            {testimonial.plan_purchased && (
              <span className="text-primary"> • {testimonial.plan_purchased}</span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;

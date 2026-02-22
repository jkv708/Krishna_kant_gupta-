import { Award, Calendar } from "lucide-react";

const AwardCard = ({ award }) => {
  return (
    <div 
      className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm card-hover"
      data-testid={`award-card-${award.id}`}
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center flex-shrink-0">
          <Award className="w-7 h-7 text-white" />
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 
            className="text-lg font-bold text-gray-900 mb-1"
            style={{ fontFamily: 'Merriweather, serif' }}
          >
            {award.title}
          </h3>
          <p className="text-primary text-sm font-medium mb-2">
            {award.issuing_authority}
          </p>
          <div className="flex items-center gap-1 text-gray-500 text-sm mb-2">
            <Calendar className="w-4 h-4" />
            <span>{award.year}</span>
          </div>
          {award.description && (
            <p className="text-gray-600 text-sm leading-relaxed">
              {award.description}
            </p>
          )}
        </div>
      </div>

      {/* Certificate Image (if available) */}
      {award.certificate_image && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <img
            src={award.certificate_image}
            alt={`${award.title} certificate`}
            className="w-full h-40 object-cover rounded-lg"
          />
        </div>
      )}
    </div>
  );
};

export default AwardCard;

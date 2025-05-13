
import { ArrowRight } from 'lucide-react';
import { AspectRatio } from '@/components/ui/aspect-ratio';

const MovieProjectCard = ({ title, description, image, tags, link, rating, year }) => {
  return (
    <div className="group relative bg-white/5 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden transform transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:scale-[1.03] hover:shadow-2xl border border-white/10">
      
      {/* Image with aspect ratio and smooth zoom effect */}
      <div className="relative">
        <AspectRatio ratio={16/9} className="overflow-hidden bg-black/20">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transform transition-all duration-700 ease-in-out group-hover:scale-110"
          />
        </AspectRatio>
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="p-5 text-white">
        {/* Metadata */}
        <div className="flex justify-between items-center text-sm mb-3">
          <span className="bg-genz-teal/20 text-genz-teal px-2.5 py-1 rounded-full font-medium">{year}</span>
          <span className="text-yellow-300 font-semibold flex items-center gap-1">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
            </svg>
            {rating}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold mb-2 group-hover:text-genz-cyan transition-colors">{title}</h3>

        {/* Description */}
        <p className="text-sm text-gray-300 mb-4 line-clamp-3">{description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="bg-white/5 border border-white/10 text-xs px-2.5 py-1 rounded-full transition-all duration-300 hover:bg-white/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Link */}
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-genz-cyan font-medium hover:underline group/link"
        >
          View Project 
          <ArrowRight size={16} className="ml-1 transform transition-transform duration-300 group-hover/link:translate-x-1" />
        </a>
      </div>
    </div>
  );
};

export default MovieProjectCard;


import { useState } from 'react';
import { ArrowUpRight, Star, Play } from 'lucide-react';

interface MovieProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  rating?: number;
  year?: number;
  isFeatured?: boolean;
}

const MovieProjectCard = ({ 
  title, 
  description, 
  image, 
  tags, 
  link, 
  rating = 4.5,
  year = 2023,
  isFeatured = false 
}: MovieProjectCardProps) => {
  const [isHovering, setIsHovering] = useState(false);

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative">
          <Star size={14} className="text-gray-400" />
          <div className="absolute top-0 left-0 overflow-hidden" style={{ width: '50%' }}>
            <Star size={14} className="fill-yellow-400 text-yellow-400" />
          </div>
        </div>
      );
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} size={14} className="text-gray-400" />);
    }

    return stars;
  };

  return (
    <div 
      className={`movie-card h-full group ${isFeatured ? 'md:grid md:grid-cols-5 gap-4' : ''}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className={`relative overflow-hidden ${isFeatured ? 'md:col-span-3' : 'aspect-video'}`}>
        {/* Poster image */}
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Movie overlay */}
        <div className="absolute inset-0 movie-gradient opacity-70"></div>
        
        {/* Play button */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform transition-transform duration-300 opacity-0 group-hover:opacity-100 group-hover:scale-110">
          <button className="bg-white/20 backdrop-blur-md p-4 rounded-full hover:bg-white/30 transition-colors border border-white/40">
            <Play fill="white" className="w-8 h-8 text-white" />
          </button>
        </div>
        
        {/* Rating badge */}
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-sm flex items-center gap-1">
          <div className="flex">{renderStars(rating)}</div>
          <span className="font-bold">{rating.toFixed(1)}</span>
        </div>
        
        {/* Year badge */}
        <div className="absolute top-4 left-4 bg-genz-teal/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold">
          {year}
        </div>
      </div>
      
      <div className={`p-5 ${isFeatured ? 'md:col-span-2' : ''} flex flex-col justify-between`}>
        <div>
          <h3 className="text-xl font-bold mb-2 group-hover:text-genz-teal transition-colors">{title}</h3>
          <p className="text-gray-300 mb-4 line-clamp-3">{description}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag, index) => (
              <span 
                key={index} 
                className="px-2 py-1 text-xs bg-black/40 backdrop-blur-sm rounded-full border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="inline-flex items-center text-sm text-genz-teal hover:underline group-hover:text-genz-cyan transition-colors"
        >
          View Project
          <ArrowUpRight size={14} className={`ml-1 transition-transform duration-300 ${isHovering ? 'translate-x-1 -translate-y-1' : ''}`} />
        </a>
      </div>
      
      {/* Animated glitch effect on hover */}
      {isHovering && (
        <div className="absolute inset-0 bg-genz-teal/5 mix-blend-overlay pointer-events-none animate-glitch"></div>
      )}
    </div>
  );
};

export default MovieProjectCard;

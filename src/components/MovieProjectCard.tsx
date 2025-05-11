// MovieProjectCard.jsx
const MovieProjectCard = ({ title, description, image, tags, link, rating, year }) => {
  return (
    <div className="group relative bg-white/10 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden transform transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:scale-[1.03] hover:shadow-2xl border border-white/20">
      
      {/* Image with smooth zoom effect */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-105"
        />
      </div>

      <div className="p-5 text-white">
        {/* Metadata */}
        <div className="flex justify-between items-center text-sm mb-3">
          <span className="bg-black/30 px-2 py-0.5 rounded-full">{year}</span>
          <span className="text-yellow-300 font-semibold">⭐ {rating}</span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold mb-2">{title}</h3>

        {/* Description */}
        <p className="text-sm text-gray-300 mb-4 line-clamp-3">{description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="bg-white/10 border border-white/20 text-xs px-2 py-1 rounded-full transition-all duration-300 hover:bg-white/20"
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
          className="inline-block text-genz-cyan font-medium hover:underline"
        >
          View Project →
        </a>
      </div>
    </div>
  );
};

export default MovieProjectCard;


import { useState } from 'react';

interface SkillCardProps {
  name: string;
  icon?: string;
  level?: number;
  color?: string;
}

const SkillCard = ({ name, icon, level = 80, color = "#20c997" }: SkillCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Generate a placeholder icon if none is provided
  const generatePlaceholderIcon = (name: string) => {
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div 
      className="skill-card flex flex-col items-center justify-center gap-2 h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ 
        boxShadow: isHovered ? `0 0 15px ${color}40` : 'none',
        borderColor: isHovered ? `${color}80` : 'rgba(255, 255, 255, 0.2)'
      }}
    >
      {icon ? (
        <img src={icon} alt={name} className="w-10 h-10 mb-1" />
      ) : (
        <div 
          className="w-10 h-10 rounded-lg flex items-center justify-center mb-1 font-bold"
          style={{ backgroundColor: `${color}30`, color }}
        >
          {generatePlaceholderIcon(name)}
        </div>
      )}
      
      <h3 className="font-medium text-center">{name}</h3>
      
      {/* Skill level bar */}
      <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mt-1">
        <div 
          className="h-full transition-all duration-500 ease-out"
          style={{ 
            width: isHovered ? `${level}%` : '15%',
            backgroundColor: color
          }}
        ></div>
      </div>
    </div>
  );
};

export default SkillCard;


import { useState } from 'react';
import { Figma, Photoshop, Illustrator, Wordpress, Youtube } from 'lucide-react';

interface SkillCardProps {
  name: string;
  icon?: string;
  iconType?: 'figma' | 'photoshop' | 'illustrator' | 'wordpress' | 'youtube';
  level?: number;
  color?: string;
}

const SkillCard = ({ name, icon, iconType, level = 80, color = "#b565ff" }: SkillCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const getIcon = () => {
    switch (iconType) {
      case 'figma':
        return <Figma size={40} className="text-[#b565ff]" />;
      case 'photoshop':
        return <Photoshop size={40} className="text-[#b565ff]" />;
      case 'illustrator':
        return <Illustrator size={40} className="text-[#b565ff]" />;
      case 'wordpress':
        return <Wordpress size={40} className="text-[#b565ff]" />;
      case 'youtube':
        return <Youtube size={40} className="text-[#b565ff]" />;
      default:
        return null;
    }
  };
  
  // Generate a placeholder icon if none is provided
  const generatePlaceholderIcon = (name: string) => {
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div 
      className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#13121a] transition-all duration-300 hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ 
        boxShadow: isHovered ? `0 0 15px ${color}40` : 'none',
      }}
    >
      <div className="mb-4">
        {iconType ? (
          getIcon()
        ) : icon ? (
          <img src={icon} alt={name} className="w-16 h-16 mb-1" />
        ) : (
          <div 
            className="w-16 h-16 rounded-xl flex items-center justify-center mb-1 font-bold"
            style={{ backgroundColor: `${color}30`, color }}
          >
            {generatePlaceholderIcon(name)}
          </div>
        )}
      </div>
      
      <h3 className="font-medium text-center text-xl mb-1">{name}</h3>
    </div>
  );
};

export default SkillCard;

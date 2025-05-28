
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MovieProjectCard from '@/components/MovieProjectCard';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const categories = ['All', 'Web Design', 'UI/UX', 'Branding'];
  const [activeCategory, setActiveCategory] = useState('All');

  const allProjects = [
    {
{
  "title": "Aasia Consultancy Website",
  "description": "Complete brand identity system for a travel agency including logo, style guide, and marketing materials.",
  "image": "https://cdn.thewirecutter.com/wp-content/media/2024/10/BEST-WEBSITE-BUILDERS-2048px-4748-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp",
  "tags": ["Branding", "React JS", "Web Design", "Identity", "Firebase"],
  "link": "https://aasiaconsultancy.vercel.app",
  "rating": 5.0,
  "year": 2025,
  "category": "Web Design"
}

  ];

  const filteredProjects = activeCategory === 'All' 
    ? allProjects 
    : allProjects.filter(project => project.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#051a20] text-white">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              All <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-10">
              Browse my complete portfolio of work categorized by type of project
            </p>
            
            {/* Categories Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {categories.map((category) => (
                <Button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  variant={activeCategory === category ? "default" : "outline"}
                  className={activeCategory === category 
                    ? "bg-genz-teal hover:bg-genz-teal/90"
                    : "border-white/20 hover:border-genz-teal hover:text-genz-teal"
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <MovieProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Projects;

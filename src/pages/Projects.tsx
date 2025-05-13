
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MovieProjectCard from '@/components/MovieProjectCard';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const categories = ['All', 'Web Design', 'Mobile App', 'UI/UX', 'Branding', '3D'];
  const [activeCategory, setActiveCategory] = useState('All');

  const allProjects = [
    {
      title: "E-Commerce Platform",
      description: "A fully responsive e-commerce platform with cart functionality, user authentication, and payment processing.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["React", "TypeScript", "Stripe", "Tailwind"],
      link: "#",
      rating: 4.8,
      year: 2023,
      category: "Web Design"
    },
    {
      title: "3D Product Configurator",
      description: "An interactive 3D product configurator that allows users to customize products in real-time.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["Three.js", "React", "WebGL", "GSAP"],
      link: "#",
      rating: 4.9,
      year: 2023,
      category: "3D"
    },
    {
      title: "Portfolio for Photographer",
      description: "A minimalist portfolio website for a professional photographer with gallery and booking features.",
      image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["Next.js", "Animation", "CMS", "Framer Motion"],
      link: "#",
      rating: 4.7,
      year: 2022,
      category: "Web Design"
    },
    {
      title: "Music Streaming App",
      description: "A modern music streaming application with playlist creation, song recommendations, and social features.",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["React", "Node.js", "MongoDB", "Web Audio API"],
      link: "#",
      rating: 4.6,
      year: 2022,
      category: "Mobile App"
    },
    {
      title: "Dashboard UI",
      description: "A comprehensive admin dashboard with analytics, user management, and customizable widgets.",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["Vue", "TypeScript", "D3.js", "Firebase"],
      link: "#",
      rating: 4.5,
      year: 2021,
      category: "UI/UX"
    },
    {
      title: "Travel Blog Platform",
      description: "A blog platform focused on travel content with location tagging and interactive maps.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["React", "GraphQL", "Mapbox", "Contentful"],
      link: "#",
      rating: 4.7,
      year: 2021,
      category: "Web Design"
    },
    {
      title: "Mobile Fitness App",
      description: "A fitness app with workout tracking, nutrition planning, and progress visualization.",
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["React Native", "Firebase", "Redux", "Apple Health"],
      link: "#",
      rating: 4.8,
      year: 2022,
      category: "Mobile App"
    },
    {
      title: "Brand Identity System",
      description: "Complete brand identity system for a technology startup including logo, style guide, and marketing materials.",
      image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["Branding", "Illustrator", "Photoshop", "Identity"],
      link: "#",
      rating: 4.9,
      year: 2023,
      category: "Branding"
    },
    {
      title: "AR Shopping Experience",
      description: "Augmented reality shopping experience allowing users to visualize products in their own space.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["ARKit", "Unity", "3D Modeling", "UI Design"],
      link: "#",
      rating: 4.8,
      year: 2023,
      category: "3D"
    },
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

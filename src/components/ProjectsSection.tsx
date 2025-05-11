
import { useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import MovieProjectCard from './MovieProjectCard';

const ProjectsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A fully responsive e-commerce platform with cart functionality, user authentication, and payment processing.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["React", "TypeScript", "Stripe", "Tailwind"],
      link: "#",
      rating: 4.8,
      year: 2023
    },
    {
      title: "3D Product Configurator",
      description: "An interactive 3D product configurator that allows users to customize products in real-time.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["Three.js", "React", "WebGL", "GSAP"],
      link: "#",
      rating: 4.9,
      year: 2023
    },
    {
      title: "Portfolio for Photographer",
      description: "A minimalist portfolio website for a professional photographer with gallery and booking features.",
      image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["Next.js", "Animation", "CMS", "Framer Motion"],
      link: "#",
      rating: 4.7,
      year: 2022
    },
    {
      title: "Music Streaming App",
      description: "A modern music streaming application with playlist creation, song recommendations, and social features.",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["React", "Node.js", "MongoDB", "Web Audio API"],
      link: "#",
      rating: 4.6,
      year: 2022
    },
    {
      title: "Dashboard UI",
      description: "A comprehensive admin dashboard with analytics, user management, and customizable widgets.",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["Vue", "TypeScript", "D3.js", "Firebase"],
      link: "#",
      rating: 4.5,
      year: 2021
    },
    {
      title: "Travel Blog Platform",
      description: "A blog platform focused on travel content with location tagging and interactive maps.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&h=500&q=80",
      tags: ["React", "GraphQL", "Mapbox", "Contentful"],
      link: "#",
      rating: 4.7,
      year: 2021
    }
  ];

  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#051a20] via-[#062730] to-[#051a20] opacity-80"></div>
      
      {/* Movie reel decoration */}
      <div className="absolute right-10 top-40 opacity-10 animate-rotate-slow">
        <div className="w-40 h-40 rounded-full border-8 border-dashed border-white"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-white"></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My <span className="text-gradient">Projects</span></h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Explore my recent work across web design and development,
            showcasing my skills and creative approach.
          </p>
        </div>
        
        {/* Featured Project */}
        <div className="mb-16 px-4">
          <Carousel 
            className="w-full max-w-5xl mx-auto"
            onSelect={(index) => {
              if (typeof index === 'number') {
                setActiveIndex(index);
              }
            }}
          >
            <CarouselContent>
              {projects.map((project, index) => (
                <CarouselItem key={index} className="md:basis-4/5 lg:basis-3/4">
                  <div className="p-1">
                    <MovieProjectCard 
                      {...project} 
                      isFeatured={true}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 bg-black/40 hover:bg-black/60 border-genz-teal/50" />
            <CarouselNext className="right-2 bg-black/40 hover:bg-black/60 border-genz-teal/50" />
          </Carousel>
          
          {/* Pagination indicator */}
          <div className="flex justify-center mt-6 gap-2">
            {projects.map((_, index) => (
              <button 
                key={index} 
                className={`w-2 h-2 rounded-full transition-all ${activeIndex === index ? 'w-6 bg-genz-teal' : 'bg-white/30'}`}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
        
        {/* All Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <MovieProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
      
      {/* Background Elements */}
      <div className="absolute top-1/4 -right-20 w-72 h-72 bg-genz-cyan/20 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-1/4 -left-20 w-72 h-72 bg-genz-teal/20 rounded-full blur-3xl opacity-30"></div>
    </section>
  );
};

export default ProjectsSection;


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
    title: "Aasia Consultancy Website",
    description: "A complete web solution for Aasia Consultancy, featuring a custom brand identity, modern web design, and seamless user experience.",
    image: "https://cdn.thewirecutter.com/wp-content/media/2024/10/BEST-WEBSITE-BUILDERS-2048px-4748-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp",
    tags: ["Branding", "React JS", "Web Design", "Identity", "Firebase"],
    link: "https://aasiaconsultancy.vercel.app",
    rating: 5.0,
    year: 2025,
    category: "Web Design"
  },
  {
    title: "Aasia Consultancy Branding",
    description: "Crafted the complete branding package for Aasia Consultancy, including logo design, visual identity, and marketing materials.",
    image: "https://www.zilliondesigns.com/blog/wp-content/uploads/visual-identity.jpg",
    tags: ["Branding", "Photoshop", "Illustrator"],
    link: "",
    rating: 4.5,
    year: 2025,
    category: "UI/UX"
  },
  {
    title: "LinkBloom",
    description: "A sleek Linktree-style platform to organize and share all your important links from a single, customizable page.",
    image: "https://static.wixstatic.com/media/a77aa0_69f2fa8a2951424ca63d1c2cfc75a1cc~mv2.png/v1/fill/w_568,h_376,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/a77aa0_69f2fa8a2951424ca63d1c2cfc75a1cc~mv2.png",
    tags: ["Website", "React", "Firebase"],
    link: "https://linkbloom1.vercel.app",
    rating: 4.9,
    year: 2025,
    category: "Web Design"
  },
  {
    title: "ResumeFlow",
    description: "A user-friendly, free resume builder that helps job seekers design and generate professional resumes effortlessly.",
    image: "https://content-management-files.canva.com/cdn-cgi/image/f=auto,q=70/9048613a-e8d0-4e3e-b689-ab4a7c223bb4/ai-resume-builder_promo-showcase_01_2x.png",
    tags: ["Website", "React", "Next.js"],
    link: "https://resumeflow.vercel.app",
    rating: 4.6,
    year: 2025,
    category: "Web Design"
  },
  {
    title: "Invoice Pilot",
    description: "A streamlined invoice creation tool for small businesses and freelancers, built with modern web technologies.",
    image: "https://www.visme.co/wp-content/uploads/2024/06/ai-invoice-row-4.jpg",
    tags: ["Website", "React", "Firebase", "Next.js"],
    link: "https://invoicepilot.vercel.app",
    rating: 4.3,
    year: 2025,
    category: "Web Design"
  },
  {
    title: "TripLedger",
    description: "An intuitive expense management app tailored for agencies to track spending, generate reports, and stay organized.",
    image: "https://www.wellybox.com/wp-content/uploads/2021/01/9-expense-manager-app-1024x682.jpg",
    tags: ["Website", "React JS", "Firebase", "Next.js"],
    link: "https://tripledger.vercel.app",
    rating: 4.9,
    year: 2025,
    category: "Web Design"
  },
  {
    title: "DigitalMoi",
    description: "A digital platform celebrating and preserving Indian traditions through a beautifully crafted online experience.",
    image: "https://i.ytimg.com/vi/rPNN6tiGI0U/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAlQgh1rOGyAxAAMqnmiRox60RgnQ",
    tags: ["Web", "Firebase", "React"],
    link: "https://digitalmoi.vercel.app",
    rating: 5.0,
    year: 2024,
    category: "Web Design"
  },
  {
    title: "Foofio",
    description: "A modern food ordering website that connects users with local restaurants for easy online orders and deliveries.",
    image: "https://cdn.dribbble.com/userupload/32139119/file/original-b859d5b0993647b67ee5de74bd298a8e.jpg?resize=800x0",
    tags: ["Website", "JavaScript", "Firebase"],
    link: "https://foodio.vercel.app",
    rating: 3.5,
    year: 2025,
    category: "Web Design"
  },
  {
    title: "React Blog",
    description: "A responsive React-based blog application for creating, managing, and showcasing blog posts with Firebase backend.",
    image: "https://images04.nicepage.com/feature/583347/pt/blog-category.jpg",
    tags: ["Web", "React", "Firebase"],
    link: "https://gogul-blog.vercel.app",
    rating: 3.5,
    year: 2025,
    category: "Web Design"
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

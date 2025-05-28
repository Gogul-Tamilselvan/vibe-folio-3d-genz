
import { ArrowRight } from 'lucide-react';
import MovieProjectCard from './MovieProjectCard';
import { useNavigate } from 'react-router-dom';

const ProjectsSection = () => {
  const navigate = useNavigate();
  
  const projects = [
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
  
  ];

  const handleViewAllProjects = () => {
    navigate('/projects');
  };

  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#051a20] via-[#062730] to-[#051a20] opacity-80"></div>

      {/* Decoration */}
      <div className="absolute right-10 top-40 opacity-10 animate-spin-slow">
        <div className="w-40 h-40 rounded-full border-8 border-dashed border-white"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-white"></div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Explore my recent work across web design and development,
            showcasing my skills and creative approach.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <MovieProjectCard key={index} {...project} />
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="mt-16 text-center">
          <button 
            onClick={handleViewAllProjects}
            className="group bg-glass px-8 py-3 rounded-full border border-genz-cyan/30 hover:border-genz-cyan text-white hover:text-genz-cyan transition-colors duration-300"
          >
            <span className="flex items-center gap-2">
              View All Projects
              <ArrowRight className="transform transition-transform duration-300 group-hover:translate-x-1" size={18} />
            </span>
          </button>
        </div>
      </div>

      {/* Background Blobs */}
      <div className="absolute top-1/4 -right-20 w-72 h-72 bg-genz-cyan/20 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-1/4 -left-20 w-72 h-72 bg-genz-teal/20 rounded-full blur-3xl opacity-30"></div>
    </section>
  );
};

export default ProjectsSection;

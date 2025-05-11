import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/10 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <a href="#" className="text-2xl font-bold text-gradient">
              Gogul Tamilselvan<span className="text-white">.</span>
            </a>
            <p className="text-gray-300 mt-2 max-w-sm">
            Designing bold, innovative digital experiences that spark creativity and drive success.
            </p>
          </div>

          <div className="flex items-center gap-10">
            <a
              href="https://www.linkedin.com/in/gogul-tamilselvan/"
              className="px-5 py-2 bg-genz-cyan text-white font-semibold rounded-full animate-pulse hover:animate-none hover:bg-genz-cyan/80 transition"
            >
              Hire Me
            </a>

            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-12 h-12 rounded-full bg-glass flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Gogul Tamilselvan. All rights reserved.
          </p>

          <div className="mt-4 md:mt-0 flex gap-6">
            <a
              href="/privacypolicy"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/termsandconditions"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-[#120b22] opacity-40 -z-10"></div>
    </footer>
  );
};

export default Footer;

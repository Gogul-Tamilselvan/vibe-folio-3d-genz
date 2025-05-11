
import { Code, Palette, Rocket } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About <span className="text-gradient">Me</span></h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            I craft visually stunning and highly functional web experiences that not only look amazing but truly connect with users at every click.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="genz-card bg-glass p-8 rounded-2xl animate-float">
            <h3 className="text-2xl font-bold mb-4">My <span className="text-gradient">Story</span></h3>
            <p className="text-gray-300 mb-2">
              My journey into design and development started with a spark.
            </p>
            <p className="text-gray-300 mb-4">
              a curiosity that evolved from being a student leader to becoming a creator. As a Master's graduate and former Student Associate President, I learned the power of leadership, collaboration, and vision. But it wasn’t until I discovered my passion for design and coding that I found my true calling. 
            </p>
            <p className="text-gray-300">
            Two years of freelancing have allowed me to turn ideas into interactive digital experiences, while my YouTube channel has become a space where I share my creative journey and insights with a growing community. With 1 year of work experience and a deep drive for innovation, I’m all about building web experiences that not only function but truly inspire.
            </p>
          </div>

          <div className="space-y-6">
            <div className="genz-card bg-glass p-6 rounded-2xl">
              <div className="flex items-start gap-4">
                <span className="p-3 bg-genz-purple/20 rounded-lg">
                  <Palette className="text-genz-purple" size={24} />
                </span>
                <div>
                  <h4 className="text-xl font-bold mb-2">Design Philosophy</h4>
                  <p className="text-gray-300">
                  I design with the user in mind, blending accessibility, ease of use, and stunning visuals to create functional and inspiring experiences.
                  </p>
                </div>
              </div>
            </div>

            <div className="genz-card bg-glass p-6 rounded-2xl">
              <div className="flex items-start gap-4">
                <span className="p-3 bg-genz-orange/20 rounded-lg">
                  <Code className="text-genz-orange" size={24} />
                </span>
                <div>
                  <h4 className="text-xl font-bold mb-2">Development Approach</h4>
                  <p className="text-gray-300">
                    Clean, maintainable code with modern frameworks and a focus on performance.
                  </p>
                </div>
              </div>
            </div>

            <div className="genz-card bg-glass p-6 rounded-2xl">
              <div className="flex items-start gap-4">
                <span className="p-3 bg-genz-magenta/20 rounded-lg">
                  <Rocket className="text-genz-magenta" size={24} />
                </span>
                <div>
                  <h4 className="text-xl font-bold mb-2">Skills & Expertise</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {["HTML/CSS", "JavaScript", "React", "TypeScript", "Redux", "Bootstrap", "Tailwind", "Node.js", "Express.js", "SQL", "Unit Testing", "Rest API", "UX/UI", "Figma", "Wireframes", "User centeric design", "Photoshop", "Illustrator", "Wordpress"].map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-sm bg-white/10 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-genz-purple/30 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-genz-magenta/20 rounded-full blur-3xl opacity-30"></div>
    </section>
  );
};

export default AboutSection;

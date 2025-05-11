
import { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // This would normally connect to a backend service
    console.log('Form submitted:', formData);
    
    // Show success message
    toast.success('Message sent successfully! I\'ll get back to you soon.', {
      position: 'top-center',
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <section id="contact" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Get In <span className="text-gradient">Touch</span></h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Have a project in mind or want to collaborate? I'm just a message away.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          <div className="col-span-1 lg:col-span-2 space-y-8">
            <div className="bg-glass p-6 rounded-2xl">
              <div className="flex items-start gap-4">
                <span className="p-3 bg-genz-purple/20 rounded-lg">
                  <Mail className="text-genz-purple" size={24} />
                </span>
                <div>
                  <h4 className="text-xl font-bold mb-1">Email</h4>
                  <a href="mailto:hello@portfolio.dev" className="text-gray-300 hover:text-white transition-colors">
                    hello@portfolio.dev
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-glass p-6 rounded-2xl">
              <div className="flex items-start gap-4">
                <span className="p-3 bg-genz-orange/20 rounded-lg">
                  <MapPin className="text-genz-orange" size={24} />
                </span>
                <div>
                  <h4 className="text-xl font-bold mb-1">Location</h4>
                  <p className="text-gray-300">
                    San Francisco, California
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-glass p-6 rounded-2xl">
              <h4 className="text-xl font-bold mb-4">Let's Connect</h4>
              <div className="flex gap-4">
                <a 
                  href="#" 
                  className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-genz-purple/20 transition-colors"
                  aria-label="Twitter"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-genz-purple/20 transition-colors"
                  aria-label="Instagram"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-genz-purple/20 transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect width="4" height="12" x="2" y="9"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-genz-purple/20 transition-colors"
                  aria-label="GitHub"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                    <path d="M9 18c-4.51 2-5-2-7-2"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="col-span-1 lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-glass p-6 md:p-8 rounded-2xl">
              <h4 className="text-xl font-bold mb-6">Send Me a Message</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="bg-white/5 border-white/10 focus:border-genz-purple focus:ring-genz-purple"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    className="bg-white/5 border-white/10 focus:border-genz-purple focus:ring-genz-purple"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="bg-white/5 border-white/10 focus:border-genz-purple focus:ring-genz-purple"
                />
              </div>
              
              <div className="space-y-2 mb-6">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message"
                  className="bg-white/5 border-white/10 focus:border-genz-purple focus:ring-genz-purple min-h-[120px]"
                  required
                />
              </div>
              
              <Button type="submit" className="bg-genz-purple hover:bg-genz-purple/90 w-full md:w-auto">
                Send Message
                <Send size={16} className="ml-2" />
              </Button>
            </form>
          </div>
        </div>
      </div>
      
      {/* Background Elements */}
      <div className="absolute top-1/3 -left-20 w-64 h-64 bg-genz-magenta/20 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-1/3 -right-20 w-64 h-64 bg-genz-purple/20 rounded-full blur-3xl opacity-30"></div>
    </section>
  );
};

export default ContactSection;

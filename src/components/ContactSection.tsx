import { useState } from 'react';
import {
  Mail,
  MapPin,
  Send,
  Linkedin,
  Facebook,
  Instagram,
  Github,
  Youtube
} from 'lucide-react';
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

    const sendEmail = async () => {
      try {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            service_id: 'service_bb7cw6c',
            template_id: 'template_jaqv40n',
            user_id: 'F9w2ArHGzC2eNm73b',
            template_params: {
              name: formData.name,
              email: formData.email,
              subject: formData.subject,
              message: formData.message,
            }
          })
        });

        if (response.ok) {
          toast.success('Message sent successfully! I\'ll get back to you soon.', { position: 'top-center' });
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          toast.error('Failed to send the message. Please try again later.', { position: 'top-center' });
        }
      } catch (error) {
        toast.error('An error occurred. Please try again later.', { position: 'top-center' });
      }
    };

    sendEmail();
  };

  return (
    <section id="contact" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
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
                  <a href="mailto:gogultamilselvan@gmail.com" className="text-gray-300 hover:text-white transition-colors">
                    gogultamilselvan@gmail.com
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
                  <p className="text-gray-300">Bangalore</p>
                </div>
              </div>
            </div>

            <div className="bg-glass p-6 rounded-2xl">
              <h4 className="text-xl font-bold mb-4">Connect With Me</h4>
              <div className="flex flex-wrap gap-4">
                {[
                  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gogul-tamilselvan/', Icon: Linkedin },
                  { label: 'Facebook', href: '#', Icon: Facebook },
                  { label: 'Instagram', href: 'https://www.instagram.com/gogultamilselvan/', Icon: Instagram },
                  { label: 'GitHub', href: 'https://github.com/Gogul-Tamilselvan', Icon: Github },
                  { label: 'YouTube', href: '#', Icon: Youtube },
                ].map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full transition-all duration-300 hover:bg-genz-purple/20 hover:scale-110 hover:shadow-lg"
                    aria-label={label}
                  >
                    <Icon size={20} className="text-white hover:text-genz-purple transition-colors duration-300" />
                  </a>

                ))}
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

      {/* Background Effects */}
      <div className="absolute top-1/3 -left-20 w-64 h-64 bg-genz-magenta/20 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-1/3 -right-20 w-64 h-64 bg-genz-purple/20 rounded-full blur-3xl opacity-30"></div>
    </section>
  );
};

export default ContactSection;

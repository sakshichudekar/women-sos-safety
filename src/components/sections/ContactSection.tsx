import { useState } from "react";
import { Mail, User, MessageSquare, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import emailjs from "@emailjs/browser";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setIsLoading(true);

      emailjs
        .send(
          "service_ji1bdij", // Your Service ID
          "template_dksnpuu", // Your Template ID
          {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
          },
          "wiSJW5B1ERX2-oosA" // Your Public Key
        )
        .then(
          (response) => {
            console.log("SUCCESS!", response.status, response.text);
            setIsLoading(false);
            setIsSubmitted(true);
            setFormData({ name: "", email: "", message: "" });
          },
          (error) => {
            console.error("FAILED...", error);
            setIsLoading(false);
            alert("Something went wrong. Please try again later.");
          }
        );
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-neon-cyan mb-4">
            Get in Touch
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Contact </span>
            <span className="neon-text">Us</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Have questions about the Women Safety IoT Device? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="glass-card p-8 md:p-10">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                <div className="w-20 h-20 rounded-full bg-neon-cyan/20 flex items-center justify-center mb-6 glow-cyan">
                  <CheckCircle className="w-10 h-10 text-neon-cyan" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                  Message Sent!
                </h3>
                <p className="text-muted-foreground mb-6">
                  Thank you for reaching out. We'll get back to you soon.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setIsSubmitted(false)}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-display text-xl font-bold text-foreground mb-6">
                  Send a Message
                </h3>

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Your Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="pl-12 h-12 bg-muted/50 border-glass-border focus:border-neon-pink focus:ring-neon-pink/20"
                    />
                  </div>
                  {errors.name && (
                    <p className="text-sm text-destructive mt-1">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="pl-12 h-12 bg-muted/50 border-glass-border focus:border-neon-pink focus:ring-neon-pink/20"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-destructive mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Your Message
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      rows={5}
                      className="pl-12 bg-muted/50 border-glass-border focus:border-neon-pink focus:ring-neon-pink/20 resize-none"
                    />
                  </div>
                  {errors.message && (
                    <p className="text-sm text-destructive mt-1">{errors.message}</p>
                  )}
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      Send Message
                    </span>
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="glass-card p-8">
              <h3 className="font-display text-xl font-bold text-foreground mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-neon-pink/10 flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-neon-pink" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">
                      Project Developer
                    </div>
                    <div className="font-display font-bold text-lg text-foreground">
                      Women Safety Team
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-neon-cyan/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-neon-cyan" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">
                      Email Address
                    </div>
                    <a
                      href="mailto:sakshichudekar1094@gmail.com"
                      className="font-display font-bold text-lg text-foreground hover:text-neon-pink transition-colors duration-300"
                    >
                      sakshichudekar1094@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-6 text-center hover-lift">
                <div className="font-display text-3xl font-bold neon-text mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Protection Ready</div>
              </div>
              <div className="glass-card p-6 text-center hover-lift">
                <div className="font-display text-3xl font-bold neon-text mb-2">IoT</div>
                <div className="text-sm text-muted-foreground">Connected Device</div>
              </div>
            </div>

            <div className="glass-card p-6">
              <p className="text-muted-foreground text-sm leading-relaxed">
                This is a college project demonstrating the potential of IoT technology in women's safety. 
                For inquiries about the project, collaboration opportunities, or technical discussions, please 
                don't hesitate to reach out.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

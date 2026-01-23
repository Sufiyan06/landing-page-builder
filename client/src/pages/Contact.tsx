import { motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Enhanced security validation
const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters")
    .regex(/^[a-zA-Z\s\-'\.]+$/, "Name contains invalid characters"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(255, "Email must be less than 255 characters")
    .toLowerCase()
    .trim(),
  company: z
    .string()
    .max(200, "Company name must be less than 200 characters")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be less than 5000 characters")
    .trim(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("company", data.company || "");
      formData.append("message", data.message);
      
      const response = await fetch("https://formsubmit.co/ajax/sufiyantariq06@gmail.com", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      setIsSubmitted(true);
      form.reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Error",
        description: "Failed to submit form. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Cite Solution | Get in Touch</title>
        <meta
          name="description"
          content="Get in touch with Cite Solution. Schedule a consultation to discuss how Generative Engine Optimization (GEO) can transform your brand's AI visibility."
        />
        <meta
          name="keywords"
          content="contact Cite Solution, GEO consultation, AI marketing inquiry, contact form"
        />
        <meta property="og:title" content="Contact Us - Cite Solution" />
        <meta
          property="og:description"
          content="Let's discuss how GEO can transform your digital presence"
        />
        <link rel="canonical" href="https://nextagency.com/contact" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Navbar />

        <main className="pt-32 pb-20 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Hero Section */}
              <div className="mb-16">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="font-mono text-xs text-white/40 uppercase">
                    Contact
                  </span>
                </div>
                <h1 className="font-display text-6xl md:text-7xl text-white mb-6 leading-tight">
                  Let's Build the
                  <br />
                  <span className="text-accent">Future Together</span>
                </h1>
                <p className="text-xl text-white/60 leading-relaxed">
                  Ready to transform your brand's AI visibility? Get in touch
                  and let's discuss how Generative Engine Optimization can
                  position you at the forefront of the conversational web.
                </p>
              </div>

              {/* Contact Form */}
              <div className="border border-white/10 p-8 md:p-12">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-4" />
                    <h2 className="font-display text-3xl text-white mb-4">
                      Thank You!
                    </h2>
                    <p className="text-white/70 text-lg">
                      We've received your message and will get back to you
                      shortly.
                    </p>
                  </motion.div>
                ) : (
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-8"
                    >
                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/80 font-mono text-xs uppercase tracking-wider">
                                Name *
                              </FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  className="rounded-none border-white/20 bg-transparent text-white placeholder:text-white/40 focus-visible:ring-accent focus-visible:border-accent"
                                  placeholder="John Doe"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/80 font-mono text-xs uppercase tracking-wider">
                                Email *
                              </FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  type="email"
                                  className="rounded-none border-white/20 bg-transparent text-white placeholder:text-white/40 focus-visible:ring-accent focus-visible:border-accent"
                                  placeholder="john@company.com"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white/80 font-mono text-xs uppercase tracking-wider">
                              Company
                            </FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                className="rounded-none border-white/20 bg-transparent text-white placeholder:text-white/40 focus-visible:ring-accent focus-visible:border-accent"
                                placeholder="Your Company"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white/80 font-mono text-xs uppercase tracking-wider">
                              Message *
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                rows={6}
                                className="rounded-none border-white/20 bg-transparent text-white placeholder:text-white/40 focus-visible:ring-accent focus-visible:border-accent resize-none"
                                placeholder="Tell us about your project, goals, or questions..."
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full md:w-auto px-8 py-4 bg-accent text-white font-mono text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors rounded-none"
                        disabled={form.formState.isSubmitting}
                      >
                        {form.formState.isSubmitting ? (
                          "Sending..."
                        ) : (
                          <>
                            Send Message
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                )}
              </div>

              {/* Additional Info */}
              <div className="mt-16 border-t border-white/10 pt-12">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-display text-2xl text-white mb-4">
                      What Happens Next?
                    </h3>
                    <p className="text-white/70 leading-relaxed">
                      Our team will review your inquiry and respond within 24
                      hours. We'll schedule a consultation to discuss your
                      specific needs and how GEO can transform your brand's AI
                      visibility.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-white mb-4">
                      Why Contact Us?
                    </h3>
                    <p className="text-white/70 leading-relaxed">
                      Get expert insights on AI-powered search optimization,
                      receive a custom strategy tailored to your brand, and
                      discover how to position yourself at the forefront of the
                      conversational web revolution.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

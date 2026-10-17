"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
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
import { Card } from "@/components/ui/card";
import { Loader2, Mail, MessageSquare, Send, MapPin, Globe, Sparkles } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  service: z.string().optional(),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

const YOUR_WHATSAPP_NUMBER = "6374992158";

const contactChannels = [
  {
    icon: <Mail className="w-5 h-5 text-primary" />,
    label: "Email",
    value: "jayavignesh2605@gmail.com",
    href: "mailto:jayavignesh2605@gmail.com",
  },
  {
    icon: <MessageSquare className="w-5 h-5 text-primary" />,
    label: "WhatsApp",
    value: "+91 6374992158",
    href: `https://wa.me/${YOUR_WHATSAPP_NUMBER}?text=Hi%20Jayavignesh%2C%20I%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect!`,
  },
 
];

export default function ContactPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      service: "Full Website / Mobile App / UI Design",
      message: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);

    const { name, email, service, message } = values;
    const whatsappMessage = `*New Portfolio Inquiry*\n\n*Name:* ${name}\n*Email:* ${email}\n*Service:* ${service || "General"}\n*Message:* ${message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);

    const whatsappUrl = `https://wa.me/${YOUR_WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Open WhatsApp in new tab
    window.open(whatsappUrl, "_blank");

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);

    toast({
      title: "Inquiry Prepared!",
      description: "WhatsApp is opened with your message ready to send.",
    });
    form.reset();
  };

  return (
    <div className="min-h-screen pt-28 pb-20">
      {/* Header */}
      <section className="container mx-auto px-6 md:px-12 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 bg-primary inline-block" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-muted-foreground">
              [ START A CONVERSATION ]
            </span>
          </div>
          <h1 className="font-anton text-5xl sm:text-6xl md:text-8xl uppercase tracking-tight text-white mb-6">
            LET&apos;S WORK <span className="text-primary">TOGETHER</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed max-w-3xl">
            Have a project in mind, a freelance inquiry, or just want to chat about design and code?
            Fill out the form or reach out directly.
          </p>
        </motion.div>
      </section>

      {/* Main Grid */}
      <section className="container mx-auto px-6 md:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Connect & Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
              <div className="flex items-center gap-2 mb-6">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm font-mono uppercase tracking-wider text-green-400">
                  Available for new projects
                </span>
              </div>

              <h2 className="text-2xl font-bold text-white mb-4">
                Let&apos;s turn your vision into a remarkable reality.
              </h2>
              <p className="text-white/70 leading-relaxed mb-8 text-base">
                I typically respond within 24 hours. Send a direct message on WhatsApp or submit the form for immediate response.
              </p>

              <div className="space-y-5">
                {contactChannels.map((channel, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      {channel.icon}
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase text-muted-foreground">
                        {channel.label}
                      </p>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base font-semibold text-white hover:text-primary transition-colors"
                        >
                          {channel.value}
                        </a>
                      ) : (
                        <p className="text-base font-semibold text-white">{channel.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Socials Box */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
                (CONNECT ON SOCIALS)
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="https://www.instagram.com/_who.is.viki_?igsh=MWtlbmFodXp2bHIwMg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-primary hover:text-black transition-all group border border-white/5"
                >
                  <span className="font-medium text-sm">Instagram</span>
                  <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-xs">↗</span>
                </a>
                <a
                  href="https://wa.me/qr/TLRMYJTX7LV7C1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-primary hover:text-black transition-all group border border-white/5"
                >
                  <span className="font-medium text-sm">WhatsApp</span>
                  <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-xs">↗</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-primary hover:text-black transition-all group border border-white/5"
                >
                  <span className="font-medium text-sm">LinkedIn</span>
                  <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-xs">↗</span>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-primary hover:text-black transition-all group border border-white/5"
                >
                  <span className="font-medium text-sm">GitHub</span>
                  <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-xs">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <Card className="bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-12 backdrop-blur-2xl">
              <div className="mb-8">
                <h3 className="font-anton text-3xl sm:text-4xl uppercase tracking-tight text-white mb-2">
                  Send A Message
                </h3>
                <p className="text-white/70 text-sm">
                  Fill in your details below and I&apos;ll be in touch shortly.
                </p>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono uppercase tracking-wider text-white/80">
                          Your Name
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="John Doe"
                            {...field}
                            className="bg-black/50 border-white/15 focus-visible:border-primary text-white h-12"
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
                        <FormLabel className="text-xs font-mono uppercase tracking-wider text-white/80">
                          Your Email
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="john@example.com"
                            {...field}
                            className="bg-black/50 border-white/15 focus-visible:border-primary text-white h-12"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono uppercase tracking-wider text-white/80">
                          Service Needed
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="UI/UX Design, Full Website, Mobile App (Flutter)"
                            {...field}
                            className="bg-black/50 border-white/15 focus-visible:border-primary text-white h-12"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  /> */}

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono uppercase tracking-wider text-white/80">
                          Project Details
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell me about your goals, timelines, and requirements..."
                            {...field}
                            className="bg-black/50 border-white/15 focus-visible:border-primary text-white min-h-[140px]"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-black font-anton uppercase tracking-wider text-lg h-14 rounded-full transition-transform hover:scale-[1.02] cursor-pointer"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

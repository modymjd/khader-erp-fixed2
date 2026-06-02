'use client';

import React from 'react';
import Link from 'next/link';
import { Factory, Mail, Phone, MapPin, Github, Twitter, Linkedin, Globe } from 'lucide-react';
import { useUserSession } from '@/tools/FrontendSession';
export default function Footer() {
  const {
    language,
    set
  } = useUserSession();
  const handleLanguageToggle = () => {
    const newLang = language === 'ar' ? 'en' : 'ar';
    set({
      language: newLang
    });
  };

  // Deep Dark Theme Implementation:
  // Since the page is dark (#0a0d14), the Footer uses bg-card (#111827) 
  // to create a solid, stable finish without mechanical color inversion.
  return <footer className="w-full flex flex-col border-t border-border bg-card">
      {/* Top Information Matrix Container */}
      <div className="container mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: Brand Info */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group transition-all duration-300">
              <Factory className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
              <span className="font-bold text-2xl tracking-tight text-foreground">Khader <span className="text-primary">ERP</span></span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Empowering enterprise-grade factory operations, centralizing payroll, attendance, and holistic production management into one secure platform.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-6">
            <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground/50">Platform</span>
            <div className="flex flex-col gap-4">
              <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 w-fit">Dashboard</Link>
              <Link href="/myattendance" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 w-fit">Attendance Hub</Link>
              <Link href="/mysalary" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 w-fit">Payroll Records</Link>
              <Link href="/myaccountsecurity" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 w-fit">Security Settings</Link>
            </div>
          </div>

          {/* Column 3: Contact Info */}
          <div className="flex flex-col gap-6">
            <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground/50">Contact Us</span>
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3 text-sm text-muted-foreground group">
                <Phone className="w-4 h-4 shrink-0 text-primary/70 group-hover:text-primary transition-colors" />
                <span className="group-hover:text-foreground transition-colors">+971 4 123 4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground group">
                <Mail className="w-4 h-4 shrink-0 text-primary/70 group-hover:text-primary transition-colors" />
                <span className="group-hover:text-foreground transition-colors">contact@khaderfactory.com</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground group">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-primary/70 group-hover:text-primary transition-colors" />
                <span className="leading-snug group-hover:text-foreground transition-colors">
                  Industrial Area 5, Dubai<br />United Arab Emirates
                </span>
              </div>
            </div>
          </div>

          {/* Column 4: Social Media */}
          <div className="flex flex-col gap-6">
            <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground/50">Connect</span>
            <div className="flex items-center gap-3">
              <a href="https://github.com/KhaderFactory" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-base border border-border bg-background/50 text-muted-foreground hover:border-primary hover:text-primary hover:shadow-glow transition-all duration-300">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://twitter.com/KhaderFactory" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-base border border-border bg-background/50 text-muted-foreground hover:border-primary hover:text-primary hover:shadow-glow transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/company/khader-factory" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-base border border-border bg-background/50 text-muted-foreground hover:border-primary hover:text-primary hover:shadow-glow transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
        </div>
      </div>

      {/* Bottom Bar: Copyright & Settings */}
      <div className="w-full border-t border-border/40 bg-background/20">
        <div className="container mx-auto px-8 py-8 flex flex-col-reverse md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center gap-1.5 text-xs text-muted-foreground/60 font-medium">
            <span>© {new Date().getFullYear()} Khader Factory Management ERP System.</span>
            <span className="hidden md:inline text-border">|</span>
            <span>All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={handleLanguageToggle} className="group flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-border bg-card hover:border-primary hover:bg-primary/5 transition-all duration-300">
              <Globe className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                {language === 'ar' ? 'العربية (AR)' : 'English (EN)'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>;
}

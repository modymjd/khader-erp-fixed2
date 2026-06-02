'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, User, LogOut, Shield, ChevronDown, Factory } from 'lucide-react';
import { useUserSession } from '@/tools/FrontendSession';

// 扁平化配置导航项目
const navConfig = [{
  label: 'Dashboard',
  href: '/'
}, {
  label: 'My Attendance',
  href: '/myattendance'
}, {
  label: 'My Salary',
  href: '/mysalary'
}];
export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();

  // 按照规范：唯一正确读取方式
  const {
    token,
    username,
    reset
  } = useUserSession();
  const isLoggedIn = !!token;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 处理下拉菜单外部点击关闭
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 路由跳转
  const handleNavigate = (path: string) => {
    setIsMobileMenuOpen(false);
    setIsUserDropdownOpen(false);
    router.push(path);
  };

  // 退出登录逻辑
  const handleLogout = () => {
    reset();
    setIsUserDropdownOpen(false);
    router.push('/frontendlogin?status=LOGOUT_SUCCESS');
  };
  return <nav className="sticky top-0 z-50 w-full h-[60px] min-h-[60px] max-h-[60px] bg-background border-b border-border transition-base">
      <div className="container mx-auto px-8 w-full h-full flex items-center justify-between">
        
        {/* === Left: Brand Logo === */}
        <div className="flex items-center shrink-0">
          <Link href="/" className="flex items-center gap-2 group">
            <Factory className="w-6 h-6 text-primary transition-base group-hover:scale-110" />
            <span className="font-header font-bold text-foreground tracking-tight truncate">Khader ERP</span>
          </Link>
        </div>

        {/* === Center: Main Navigation (PC) === */}
        <div className="hidden md:flex flex-1 items-center justify-center gap-8 overflow-hidden px-4">
          {isLoggedIn && navConfig.map((item, index) => {
          const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return <button key={item.href} onClick={() => handleNavigate(item.href)} className={`relative py-1 flex items-center transition-base text-sm font-medium truncate cursor-pointer
                  ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                <span className="truncate">{item.label}</span>
                {isActive && <span className="absolute -bottom-[21px] left-0 w-full h-[2px] bg-primary rounded-full shadow-glow" />}
              </button>;
        })}
        </div>

        {/* === Right: User Actions / Auth === */}
        <div className="hidden md:flex items-center shrink-0">
          {isLoggedIn ? <div className="relative" ref={dropdownRef}>
              <button onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)} className={`flex items-center gap-2 px-3 py-1.5 rounded-base transition-base border border-transparent
                  ${isUserDropdownOpen ? 'bg-muted border-border' : 'hover:bg-muted/50'}`}>
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-4 h-4 text-primary" />
                </div>
                <span className="max-w-[120px] truncate text-sm font-medium text-foreground">{username || 'Employee'}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-300 ${isUserDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* User Dropdown Panel */}
              {isUserDropdownOpen && <div className="absolute top-full right-0 mt-2 w-56 bg-popover rounded-base shadow-card-lg border border-border flex flex-col py-1.5 z-[60] animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-2 mb-1">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">User Menu</p>
                  </div>
                  <button onClick={() => handleNavigate('/myaccountsecurity')} className="w-full flex items-center gap-3 px-4 py-2.5 text-foreground hover:bg-muted transition-base text-sm">
                    <Shield className="w-4 h-4 text-accent" />
                    <span>Account Security</span>
                  </button>
                  <div className="mx-2 h-px my-1.5 bg-border" />
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 text-destructive hover:bg-destructive/10 transition-base text-sm">
                    <LogOut className="w-4 h-4" />
                    <span className="font-medium">Logout</span>
                  </button>
                </div>}
            </div> : <button onClick={() => handleNavigate('/frontendlogin')} className="px-6 py-2 rounded-base bg-primary text-primary-foreground text-sm font-bold shadow-glow hover:opacity-90 transition-base active:scale-95">
              Login
            </button>}
        </div>

        {/* === Mobile Hamburger Trigger === */}
        <div className="md:hidden flex items-center shrink-0">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 rounded-base text-foreground hover:bg-muted transition-base">
            {isMobileMenuOpen ? <X className="w-6 h-6 text-primary" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* === Mobile Menu Panel === */}
      {isMobileMenuOpen && <div className="md:hidden absolute top-[60px] left-0 w-full h-screen bg-background flex flex-col px-6 py-6 gap-6 shadow-card-lg border-t border-border overflow-y-auto pb-24 z-40 animate-in slide-in-from-right-full duration-300">
          
          <div className="flex flex-col gap-2">
            <p className="px-4 text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-2">Navigation</p>
            {isLoggedIn && navConfig.map((item, index) => {
          const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return <button key={item.href} onClick={() => handleNavigate(item.href)} className={`w-full flex items-center px-4 py-3.5 rounded-base transition-base text-sm font-medium
                    ${isActive ? 'bg-primary/10 text-primary border-l-2 border-primary' : 'text-foreground hover:bg-muted'}`}>
                  <span className="truncate">{item.label}</span>
                </button>;
        })}
          </div>

          <div className="w-full h-px bg-border" />

          <div className="flex flex-col gap-2">
            {isLoggedIn ? <>
                <div className="flex items-center gap-3 px-4 py-4 bg-muted/30 rounded-base border border-border mb-2">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <span className="font-bold text-foreground truncate">{username || 'Employee'}</span>
                    <span className="text-[10px] text-muted-foreground uppercase">Workforce Member</span>
                  </div>
                </div>
                <button onClick={() => handleNavigate('/myaccountsecurity')} className="w-full flex items-center gap-3 px-4 py-3.5 rounded-base text-foreground hover:bg-muted transition-base text-sm">
                  <Shield className="w-5 h-5 text-accent" />
                  <span>Account Security</span>
                </button>
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3.5 rounded-base text-destructive hover:bg-destructive/10 transition-base text-sm font-medium mt-4">
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </> : <button onClick={() => handleNavigate('/frontendlogin')} className="w-full flex items-center justify-center px-4 py-4 rounded-base bg-primary text-primary-foreground font-bold shadow-glow transition-base active:scale-95">
                Login to Workspace
              </button>}
          </div>
        </div>}
    </nav>;
}

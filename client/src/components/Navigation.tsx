import { Link, useLocation } from "wouter";
import { Trophy, Activity, Grid, Code2 } from "lucide-react";
import { motion } from "framer-motion";

export function Navigation() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home", icon: Trophy },
    { href: "/matches", label: "Matches", icon: Activity },
    { href: "/groups", label: "Groups", icon: Grid },
    { href: "/tech", label: "Tech Stack", icon: Code2 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:top-0 md:bottom-auto z-50 bg-black/80 backdrop-blur-xl border-t md:border-b md:border-t-0 border-white/10 h-16 md:h-20">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo - Hidden on mobile for space, visible on desktop */}
        <div className="hidden md:flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/50 text-primary shadow-[0_0_15px_rgba(34,197,94,0.3)]">
            <Trophy className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl leading-none tracking-widest text-white">AFCON <span className="text-primary">2025</span></span>
            <span className="text-[10px] text-muted-foreground font-mono tracking-widest uppercase">Built with Code</span>
          </div>
        </div>

        {/* Nav Links */}
        <div className="flex w-full md:w-auto justify-around md:gap-8">
          {links.map(({ href, label, icon: Icon }) => {
            const isActive = location === href;
            
            return (
              <Link key={href} href={href} className="relative group">
                <div className={`
                  flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-2 rounded-lg transition-all duration-300
                  ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-white'}
                `}>
                  <Icon className={`w-5 h-5 ${isActive ? 'drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]' : ''}`} />
                  <span className="text-[10px] md:text-sm font-bold uppercase tracking-wider">{label}</span>
                  
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-primary/10 rounded-lg -z-10 border border-primary/20"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

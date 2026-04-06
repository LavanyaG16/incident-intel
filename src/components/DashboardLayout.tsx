import { Link, useLocation } from "react-router-dom";
import { Activity, Search, Clock, BookOpen, LifeBuoy, Brain, User, LogOut } from "lucide-react";
import { useState, useEffect } from "react";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [currentUser, setCurrentUser] = useState({ name: "System Admin", email: "admin@company.io" });

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('turf_app_user');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        // Fallback to name if it exists
        if (parsed.name) setCurrentUser(parsed);
      }
    } catch(e) {}
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('turf_app_user'); 
    window.location.href = '/'; 
  };

  const navItems = [
    { icon: Activity, label: "Monitor", path: "/monitor" },
    { icon: Search, label: "Analyzer", path: "/analyzer" },
    { icon: Clock, label: "History", path: "/history" },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      
      {/* SIDEBAR */}
      <div className="w-64 bg-card border-r border-border flex flex-col hidden md:flex shadow-sm z-10 relative">
        
        {/* BRANDING HEADER */}
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
              <Brain className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h1 className="font-black text-foreground text-lg tracking-tight leading-none mb-1">Incident Intel</h1>
              <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Command Center</p>
            </div>
          </div>
        </div>

        {/* MAIN NAVIGATION */}
        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path === '/monitor' && location.pathname === '/');
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                  isActive 
                    ? "bg-emerald-500/10 text-emerald-500 font-bold shadow-sm border border-emerald-500/20" 
                    : "text-muted-foreground font-semibold hover:bg-secondary/50 hover:text-foreground border border-transparent"
                }`}
              >
                <item.icon className={`w-4 h-4 ${isActive ? 'text-emerald-500' : 'opacity-70'}`} />
                <span className="text-sm tracking-wide">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* SECONDARY NAVIGATION */}
        <div className="p-4 space-y-2 border-t border-border/50">
          <button className="flex items-center gap-3 px-3 py-3 w-full rounded-xl text-muted-foreground font-semibold hover:bg-secondary/50 hover:text-foreground transition-all border border-transparent">
            <BookOpen className="w-4 h-4 opacity-70" />
            <span className="text-sm tracking-wide">Documentation</span>
          </button>
          <button className="flex items-center gap-3 px-3 py-3 w-full rounded-xl text-muted-foreground font-semibold hover:bg-secondary/50 hover:text-foreground transition-all border border-transparent">
            <LifeBuoy className="w-4 h-4 opacity-70" />
            <span className="text-sm tracking-wide">Support Ticket</span>
          </button>
        </div>

        {/* --- BOTTOM LOGOUT SECTION --- */}
        <div className="mt-auto p-4 border-t border-border/50">
          <div 
            onClick={handleLogout}
            className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 border border-border/50 hover:border-red-500/30 hover:bg-red-500/10 transition-all group cursor-pointer shadow-sm"
            title="Click to Logout"
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 flex-shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-left truncate pr-2">
                <span className="text-sm font-bold text-foreground tracking-tight truncate">
                  {currentUser.name}
                </span>
                <span className="text-[10px] font-mono text-muted-foreground truncate">
                  {currentUser.email}
                </span>
              </div>
            </div>
            
            <div className="text-muted-foreground group-hover:text-red-500 transition-colors">
              <LogOut className="w-[18px] h-[18px]" />
            </div>
          </div>
        </div>

      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#030712]">
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
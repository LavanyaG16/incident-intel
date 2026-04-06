import { Activity, Search, Clock, BookOpen, HelpCircle, User, Brain } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/', icon: Activity, label: 'Monitor' },
  { to: '/analyzer', icon: Search, label: 'Analyzer' },
  { to: '/history', icon: Clock, label: 'History' },
];

const bottomItems = [
  { icon: BookOpen, label: 'Docs' },
  { icon: HelpCircle, label: 'Support' },
];

export function AppSidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-border flex flex-col z-50">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center">
            <Brain className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-foreground leading-tight">AI Incident</h1>
            <p className="text-xs text-muted-foreground">Intelligence Platform</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-primary/10 text-primary glow-green'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              )
            }
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border space-y-1">
        {bottomItems.map((item) => (
          <button
            key={item.label}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-200 w-full"
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}
        <div className="flex items-center gap-3 px-3 py-2.5 mt-2 rounded-lg bg-secondary">
          <div className="w-7 h-7 rounded-full bg-accent/30 flex items-center justify-center">
            <User className="w-4 h-4 text-accent" />
          </div>
          <div>
            <p className="text-xs font-medium text-foreground">DevOps Admin</p>
            <p className="text-[10px] text-muted-foreground">admin@company.io</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

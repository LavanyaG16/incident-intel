import { useState } from 'react';
import { Brain, ShieldCheck, Zap, ArrowRight, Loader2, Activity } from 'lucide-react';
import { toast } from 'sonner';

const PROJECT_NAME = "Incident Intel";

export default function Login({ onLogin }: { onLogin: () => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handleAuthenticate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      toast.error("Please enter both Name and Email to continue.");
      return;
    }

    setIsAuthenticating(true);

    // Simulate network delay for a realistic "secure login" feel
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Save the identity to the browser memory
    localStorage.setItem('turf_app_user', JSON.stringify({ name, email }));
    
    toast.success(`Authentication successful. Welcome, ${name}.`);
    onLogin(); 
  };

  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center relative overflow-hidden font-sans">
      
      {/* Background Glowing Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 z-10">
        
        {/* LEFT COLUMN */}
        <div className="flex flex-col justify-center space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-accent/10 border border-accent/20 rounded-2xl">
              <Brain className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">{PROJECT_NAME}</h1>
          </div>

          <div className="space-y-4">
            <h2 className="text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
              Zero-Downtime <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-emerald-400">Intelligence.</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-md leading-relaxed">
              Automated root cause analysis, real-time platform monitoring, and instant AI-generated code resolutions for modern DevOps teams.
            </p>
          </div>

          <div className="mt-8 bg-gray-900/50 backdrop-blur-sm border border-gray-800 p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute left-0 top-0 w-1.5 h-full bg-gradient-to-b from-accent to-emerald-500" />
            <Activity className="absolute right-[-10%] top-[-10%] w-32 h-32 text-accent/5 rotate-12 group-hover:scale-110 transition-transform duration-700" />
            
            <p className="text-xl font-medium text-gray-200 leading-relaxed relative z-10 italic">
              "Industry average says a developer takes <span className="font-bold text-red-400">45 minutes</span> to find the root cause of a server crash. <br/><br/>
              <span className="font-black not-italic text-transparent bg-clip-text bg-gradient-to-r from-accent to-emerald-400">{PROJECT_NAME}</span> does it in <span className="font-black text-emerald-400 not-italic">45 seconds</span>."
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex items-center justify-center lg:justify-end">
          <div className="w-full max-w-md bg-gray-900/80 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-2xl">
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-accent" /> Secure Access</h3>
              <p className="text-sm text-gray-400 mt-1">Authenticate session to enter the command center.</p>
            </div>

            <form onSubmit={handleAuthenticate} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-black tracking-widest text-gray-500">Full Name</label>
                <input type="text" required placeholder="e.g. John Doe" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all text-white placeholder:text-gray-600" />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-black tracking-widest text-gray-500">Work Email</label>
                <input type="email" required placeholder="name@company.io" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all text-white placeholder:text-gray-600" />
              </div>

              <button type="submit" disabled={isAuthenticating} className="w-full py-4 mt-4 bg-white text-black hover:bg-gray-200 font-bold rounded-xl text-sm transition-all flex items-center justify-center gap-2 group disabled:opacity-70">
                {isAuthenticating ? (
                  <><Loader2 className="w-4 h-4 animate-spin text-accent" /> Authenticating...</>
                ) : (
                  <><Zap className="w-4 h-4 text-black" /> Enter Command Center <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
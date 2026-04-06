import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Clock, Globe, Shield, ArrowRight, User, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function History() {
  const [activeTab, setActiveTab] = useState<'endpoints' | 'audit'>('endpoints');
  const [logs, setLogs] = useState<any[]>([]);
  const [endpoints, setEndpoints] = useState<any[]>([]);

  useEffect(() => {
    const loadMemoryData = () => {
      let savedLogs = (window as any).turf_audit_logs;
      if (!savedLogs) {
        try { savedLogs = JSON.parse(localStorage.getItem('turf_audit_logs') || '[]'); } 
        catch(e) { savedLogs = []; }
      }
      setLogs(savedLogs || []);

      let savedEndpoints = (window as any).turf_endpoints;
      if (!savedEndpoints) {
        try { savedEndpoints = JSON.parse(localStorage.getItem('turf_endpoints') || '[]'); } 
        catch(e) { savedEndpoints = []; }
      }
      setEndpoints(savedEndpoints || []);
    };

    loadMemoryData();
    const memoryInterval = setInterval(loadMemoryData, 1000);
    return () => clearInterval(memoryInterval);
  }, []);

  return (
    <DashboardLayout>
      <div className="p-6 max-w-6xl mx-auto font-sans">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-blue-500/10 rounded-xl border border-blue-500/20">
            <Clock className="w-5 h-5 text-blue-500" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">History & Audit Logs</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-8 ml-[52px]">Review monitored endpoints and enterprise audit trails.</p>

        <div className="flex items-center gap-6 mb-6 border-b border-border/50 pb-px">
          <button 
            onClick={() => setActiveTab('endpoints')}
            className={`pb-3 text-xs font-black uppercase tracking-widest transition-colors ${activeTab === 'endpoints' ? 'border-b-2 border-blue-500 text-blue-500' : 'border-b-2 border-transparent text-muted-foreground hover:text-foreground'}`}
          >
            Endpoints
          </button>
          <button 
            onClick={() => setActiveTab('audit')}
            className={`pb-3 text-xs font-black uppercase tracking-widest transition-colors ${activeTab === 'audit' ? 'border-b-2 border-emerald-500 text-emerald-500' : 'border-b-2 border-transparent text-muted-foreground hover:text-foreground'}`}
          >
            Audit Trail
          </button>
        </div>

        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden min-h-[400px]">
          {activeTab === 'endpoints' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="divide-y divide-border/50">
              {endpoints.length === 0 ? (
                <div className="p-24 text-center text-muted-foreground flex flex-col items-center">
                  <Globe className="w-12 h-12 mb-4 opacity-20" />
                  <p className="text-sm font-bold">No endpoints monitored during this session.</p>
                  <p className="text-xs mt-2 opacity-70 font-mono">Go to the Monitor tab and enter a URL to see it here.</p>
                </div>
              ) : (
                endpoints.map((ep, i) => (
                  <div key={i} className="p-5 flex items-center justify-between hover:bg-secondary/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center border border-border/50">
                        <Globe className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-mono text-foreground font-bold">{ep.url}</p>
                        <p className="text-[10px] text-muted-foreground flex items-center gap-2 mt-1.5 font-mono uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                          Monitored at {ep.timestamp}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-mono font-black tracking-widest px-3 py-1.5 bg-emerald-500/10 text-emerald-500 rounded border border-emerald-500/20">{ep.status} OK</span>
                      <span className="text-xs font-mono text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded border border-border">{ep.latency}ms</span>
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}

          {activeTab === 'audit' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="divide-y divide-border/50">
              {logs.length === 0 ? (
                <div className="p-24 text-center text-muted-foreground flex flex-col items-center">
                  <Shield className="w-12 h-12 mb-4 opacity-20" />
                  <p className="text-sm font-bold">Audit trail is empty.</p>
                  <p className="text-xs mt-2 opacity-70 font-mono">Run an analysis or monitor an endpoint to generate logs.</p>
                </div>
              ) : (
                logs.map((log) => (
                  <div key={log.id} className="p-5 flex items-center justify-between hover:bg-secondary/30 transition-colors">
                    <div className="flex items-center gap-5">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${
                        log.action.includes('Analyzed') || log.action.includes('OCR') ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-blue-500/10 text-blue-500 border-blue-500/20'
                      }`}>
                        {log.action.includes('Analyzed') || log.action.includes('OCR') ? <Search className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-sm text-foreground font-bold flex items-center gap-2">
                          {log.action} <ArrowRight className="w-3 h-3 text-muted-foreground opacity-50" /> <span className="font-normal text-muted-foreground font-mono text-xs">{log.target}</span>
                        </p>
                        <p className="text-[10px] uppercase tracking-widest font-black text-muted-foreground mt-1.5 flex items-center gap-1.5">
                          <User className="w-3 h-3" /> ACTOR: <span className="text-foreground/80 font-mono bg-secondary/80 px-2 py-0.5 rounded border border-border/50">{log.actor}</span>
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-[10px] uppercase font-black tracking-widest px-3 py-1.5 rounded-md border ${
                        log.status === 'success' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-warning/10 text-warning border-warning/20'
                      }`}>
                        {log.status}
                      </span>
                      <p className="text-xs text-muted-foreground mt-2 font-mono">{log.timestamp}</p>
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
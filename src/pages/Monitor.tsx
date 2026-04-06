import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { AlertTriangle, TrendingUp, Zap, Globe, Activity, Loader2 } from 'lucide-react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { RiskGauge } from '@/components/RiskGauge';
import { generateResponseTimeData, errorFrequencies, recentIncidents, analyzeEndpoint } from '@/lib/mock-data';
import { toast } from 'sonner';

export default function Monitor() {
  const [chartData, setChartData] = useState(generateResponseTimeData);
  const [riskScore, setRiskScore] = useState(45);
  const [prediction, setPrediction] = useState('Normal system behavior');
  const [endpointUrl, setEndpointUrl] = useState('');
  const [latency, setLatency] = useState(142);
  const [statusCode, setStatusCode] = useState(200);

  const [liveErrors, setLiveErrors] = useState(errorFrequencies);
  const [liveIncidents, setLiveIncidents] = useState(recentIncidents);

  const [isMonitoring, setIsMonitoring] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    if (!isMonitoring) return; 
    
    const graphInterval = setInterval(() => {
      setChartData((prev) => {
        const newPoint = {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          responseTime: Math.round(120 + Math.random() * 180),
          threshold: 300,
        };
        return [...prev.slice(1), newPoint];
      });
    }, 3000);

    const riskInterval = setInterval(() => {
      setRiskScore((prev) => {
        const delta = Math.floor(Math.random() * 10) - 4;
        return Math.min(99, Math.max(10, prev + delta));
      });
    }, 4000);

    const errorInterval = setInterval(() => {
      setLiveErrors((prevErrors) => 
        prevErrors.map(err => {
          if (Math.random() > 0.6) {
            return { ...err, count: err.count + Math.floor(Math.random() * 3) + 1, lastSeen: 'Just now' };
          }
          return { ...err, lastSeen: err.lastSeen === 'Just now' ? '1 min ago' : err.lastSeen };
        })
      );
    }, 4500); 

    return () => {
      clearInterval(graphInterval);
      clearInterval(riskInterval);
      clearInterval(errorInterval);
    };
  }, [isMonitoring]);

  const handleEndpointAnalyze = useCallback(() => {
    if (!endpointUrl) return;
    const result = analyzeEndpoint(endpointUrl);
    setLatency(result.latency);
    setStatusCode(result.statusCode);
    setRiskScore(result.riskScore);
    setPrediction(result.prediction);
    setLiveErrors(errorFrequencies);
    setLiveIncidents(recentIncidents);
  }, [endpointUrl]);

  const handleStartMonitoring = (e: React.FormEvent) => {
    e.preventDefault();
    if (endpointUrl.length < 5) {
      toast.error("Please enter a valid endpoint URL");
      return;
    }
    
    setIsConnecting(true);
    setIsMonitoring(false);

    setTimeout(() => {
      handleEndpointAnalyze(); 
      setIsConnecting(false);
      setIsMonitoring(true);   
      toast.success("Connection established. Real-time telemetry active.");

      try {
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        let userName = "System Admin";
        try {
          const userStr = localStorage.getItem('turf_app_user');
          if (userStr) userName = userStr.includes('{') ? JSON.parse(userStr).name : userStr;
        } catch(e) {} 
        
        const existingEndpoints = (window as any).turf_endpoints || JSON.parse(localStorage.getItem('turf_endpoints') || '[]');
        const newEndpoint = { url: endpointUrl, status: 200, latency: 142, timestamp: now };
        const updatedEndpoints = [newEndpoint, ...existingEndpoints];
        (window as any).turf_endpoints = updatedEndpoints;
        try { localStorage.setItem('turf_endpoints', JSON.stringify(updatedEndpoints)); } catch(e) {}

        const existingLogs = (window as any).turf_audit_logs || JSON.parse(localStorage.getItem('turf_audit_logs') || '[]');
        const newLog = { 
          id: Date.now().toString(), 
          action: 'Started Endpoint Monitoring', 
          target: endpointUrl, 
          timestamp: now, 
          status: 'success', 
          actor: userName 
        };
        const updatedLogs = [newLog, ...existingLogs];
        (window as any).turf_audit_logs = updatedLogs;
        try { localStorage.setItem('turf_audit_logs', JSON.stringify(updatedLogs)); } catch(e) {}

      } catch (err) {
        console.error("Failed to save", err);
      }
    }, 1500);
  };

  const alertSeverity = riskScore > 70 ? 'critical' : riskScore > 40 ? 'warning' : 'normal';

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 font-sans max-w-7xl mx-auto">
        <form onSubmit={handleStartMonitoring} className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-2xl">
            <div className="relative flex-1">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input type="url" required placeholder="Enter API endpoint (e.g., https://api.example.com/health)" className="w-full pl-10 pr-4 py-3 rounded-xl bg-secondary/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/50 font-mono transition-all" value={endpointUrl} onChange={(e) => setEndpointUrl(e.target.value)} disabled={isConnecting} />
            </div>
          </div>
          
          <button type="submit" disabled={isConnecting || !endpointUrl} className="px-6 py-3 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/20 rounded-xl text-xs uppercase tracking-widest font-black transition-all flex items-center justify-center gap-2 disabled:opacity-50 min-w-[180px]">
            {isConnecting ? <><Loader2 className="w-4 h-4 animate-spin" /> Connecting...</> : <><Activity className="w-4 h-4" /> Start Monitoring</>}
          </button>

          {isMonitoring && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2 text-xs font-mono ml-auto">
              <span className={`px-2 py-1 rounded-md font-bold ${statusCode === 200 ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : statusCode === 401 ? 'bg-warning/20 text-warning border border-warning/20' : 'bg-destructive/20 text-destructive border border-destructive/20'}`}>{statusCode}</span>
              <span className="text-muted-foreground bg-secondary/50 px-2 py-1 rounded-md border border-border">{latency}ms</span>
            </motion.div>
          )}
        </form>

        <AnimatePresence mode="wait">
          {!isMonitoring ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center justify-center h-[60vh] border-2 border-dashed border-border/50 rounded-3xl bg-secondary/10 text-muted-foreground mt-8">
              <div className="p-5 bg-secondary/50 rounded-full mb-5 relative group">
                {isConnecting && <div className="absolute inset-0 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />}
                <Activity className={`w-12 h-12 ${isConnecting ? 'text-emerald-500 animate-pulse' : 'opacity-30'}`} />
              </div>
              <h3 className="text-xl font-bold text-foreground/70 mb-2 tracking-tight">{isConnecting ? 'Establishing secure connection...' : 'Awaiting Endpoint Target'}</h3>
              <p className="text-sm max-w-md text-center opacity-70">
                {isConnecting ? 'Bypassing WAF rules and initiating real-time telemetry stream.' : 'Enter a valid API endpoint URL above and click Start Monitoring to view live latency, error frequencies, and Turf AI risk analysis.'}
              </p>
            </motion.div>
          ) : (
            <motion.div key="dashboard" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-6">
              <div className={`rounded-xl p-4 flex items-center gap-3 shadow-sm ${alertSeverity === 'critical' ? 'bg-destructive/10 border border-destructive/30' : alertSeverity === 'warning' ? 'bg-warning/10 border border-warning/30' : 'bg-emerald-500/5 border border-emerald-500/20'}`}>
                {alertSeverity === 'critical' ? <AlertTriangle className="w-5 h-5 text-destructive animate-pulse" /> : alertSeverity === 'warning' ? <TrendingUp className="w-5 h-5 text-warning" /> : <Zap className="w-5 h-5 text-emerald-500" />}
                <p className={`text-sm font-bold tracking-wide ${alertSeverity === 'critical' ? 'text-destructive' : alertSeverity === 'warning' ? 'text-warning' : 'text-emerald-500'}`}>{prediction}</p>
              </div>

              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-8 space-y-6">
                  <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <h2 className="text-xs font-black text-muted-foreground mb-6 uppercase tracking-widest flex items-center gap-2"><Activity className="w-4 h-4 text-emerald-500" /> Live Response Time Trend</h2>
                    <ResponsiveContainer width="100%" height={250}>
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" vertical={false} />
                        <XAxis dataKey="time" tick={{ fontSize: 10, fill: 'hsl(215, 20%, 55%)', fontFamily: 'monospace' }} axisLine={false} tickLine={false} dy={10} />
                        <YAxis tick={{ fontSize: 10, fill: 'hsl(215, 20%, 55%)', fontFamily: 'monospace' }} axisLine={false} tickLine={false} dx={-10} />
                        <Tooltip contentStyle={{ backgroundColor: '#0D1117', border: '1px solid hsl(222, 30%, 18%)', borderRadius: '12px', fontSize: '12px', fontFamily: 'monospace' }} />
                        <ReferenceLine y={300} stroke="hsl(0, 72%, 51%)" strokeDasharray="3 3" label={{ value: 'Timeout Threshold', fill: 'hsl(0, 72%, 51%)', fontSize: 10, position: 'insideTopLeft', fontFamily: 'sans-serif' }} />
                        <Line type="monotone" dataKey="responseTime" stroke="hsl(142, 72%, 50%)" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: 'hsl(142, 72%, 50%)', strokeWidth: 0 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <h2 className="text-xs font-black text-muted-foreground mb-4 uppercase tracking-widest flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-orange-500" /> Recent Incidents</h2>
                    <div className="space-y-3">
                      {liveIncidents.slice(0, 4).map((incident) => (
                        <div key={incident.id} className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-border transition-colors group">
                          <div className="flex items-center gap-4">
                            <div className={`w-2.5 h-2.5 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)] ${incident.severity === 'critical' ? 'bg-destructive shadow-destructive/50 animate-pulse' : incident.severity === 'warning' ? 'bg-warning shadow-warning/50' : 'bg-emerald-500 shadow-emerald-500/50'}`} />
                            <span className="text-sm font-bold text-foreground group-hover:text-emerald-500 transition-colors">{incident.title}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md border ${incident.status === 'resolved' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : incident.status === 'pending' ? 'bg-warning/10 text-warning border-warning/20' : 'bg-destructive/10 text-destructive border-destructive/20'}`}>{incident.status}</span>
                            <span className="text-xs text-muted-foreground font-mono">{incident.timestamp}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-4 space-y-6">
                  <div className="bg-card rounded-2xl p-6 border border-border shadow-sm flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50" />
                    <RiskGauge score={riskScore} />
                  </div>

                  <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <h2 className="text-xs font-black text-muted-foreground mb-4 uppercase tracking-widest flex items-center justify-between">Error Distribution <span className="text-[10px] bg-emerald-500/20 text-emerald-500 px-2 py-1 rounded animate-pulse">LIVE</span></h2>
                    <div className="space-y-1">
                      {liveErrors.map((item) => (
                        <div key={item.error} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-secondary/50 transition-colors">
                          <span className="text-xs font-bold text-foreground/90 truncate max-w-[160px]">{item.error}</span>
                          <div className="flex items-center gap-3">
                            <motion.span key={item.count} initial={{ scale: 1.2, color: '#10b981' }} animate={{ scale: 1, color: '#10b981' }} className="text-xs font-mono font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">{item.count}</motion.span>
                            <span className="text-[10px] text-muted-foreground w-16 text-right font-mono">{item.lastSeen}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
export interface Incident {
  id: string;
  title: string;
  severity: 'critical' | 'warning' | 'info';
  timestamp: string;
  status: 'resolved' | 'pending' | 'investigating';
  rootCause?: string;
  fix?: string;
  confidence?: number;
  errorType?: string;
}

export const recentIncidents: Incident[] = [
  { id: '1', title: '500 Internal Server Error - /api/employees', severity: 'critical', timestamp: '2 mins ago', status: 'investigating', rootCause: 'Database connection pool exhausted', fix: 'Increase max_connections in pg config', confidence: 94, errorType: '500' },
  { id: '2', title: '401 Unauthorized - /api/auth/token', severity: 'warning', timestamp: '15 mins ago', status: 'pending', rootCause: 'Expired JWT token not refreshed', fix: 'Implement token refresh middleware', confidence: 88, errorType: '401' },
  { id: '3', title: '502 Bad Gateway - /api/reports', severity: 'critical', timestamp: '1 hour ago', status: 'resolved', rootCause: 'Upstream service timeout', fix: 'Add retry logic with exponential backoff', confidence: 91, errorType: '502' },
  { id: '4', title: 'CORS Policy Error - /api/uploads', severity: 'warning', timestamp: '3 hours ago', status: 'resolved', rootCause: 'Missing CORS headers for new domain', fix: 'Add domain to allowed origins list', confidence: 97, errorType: 'CORS' },
  { id: '5', title: '503 Service Unavailable - /api/search', severity: 'info', timestamp: '5 hours ago', status: 'resolved', rootCause: 'Scheduled maintenance window', fix: 'No action needed - planned downtime', confidence: 100, errorType: '503' },
  { id: '6', title: '429 Too Many Requests - /api/data', severity: 'warning', timestamp: '8 hours ago', status: 'resolved', rootCause: 'Rate limit exceeded by batch job', fix: 'Implement request throttling in batch processor', confidence: 85, errorType: '429' },
];

export const errorFrequencies = [
  { error: '500 Internal Server Error', count: 47, lastSeen: '2 mins ago' },
  { error: '401 Unauthorized', count: 32, lastSeen: '15 mins ago' },
  { error: '502 Bad Gateway', count: 18, lastSeen: '1 hour ago' },
  { error: '429 Too Many Requests', count: 12, lastSeen: '8 hours ago' },
  { error: '503 Service Unavailable', count: 8, lastSeen: '5 hours ago' },
];

export const generateResponseTimeData = () => {
  const data = [];
  const now = Date.now();
  for (let i = 30; i >= 0; i--) {
    const base = 120 + Math.sin(i * 0.3) * 40;
    const spike = i < 5 ? i * 30 : 0;
    data.push({
      time: new Date(now - i * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      responseTime: Math.round(base + spike + Math.random() * 20),
      threshold: 300,
    });
  }
  return data;
};

export const similarIncidentsMap: Record<string, Incident[]> = {
  '500': [
    { id: 's1', title: '500 Error on /api/users endpoint', severity: 'critical', timestamp: '2024-03-15', status: 'resolved', fix: 'Fixed database connection leak' },
    { id: 's2', title: '500 Error during peak traffic', severity: 'critical', timestamp: '2024-02-28', status: 'resolved', fix: 'Scaled up server instances' },
  ],
  '401': [
    { id: 's3', title: '401 on OAuth callback', severity: 'warning', timestamp: '2024-03-10', status: 'resolved', fix: 'Updated OAuth client secret' },
  ],
  '502': [
    { id: 's4', title: '502 from load balancer', severity: 'critical', timestamp: '2024-03-01', status: 'resolved', fix: 'Increased upstream timeout' },
  ],
  default: [
    { id: 's5', title: 'Generic API failure', severity: 'warning', timestamp: '2024-02-20', status: 'resolved', fix: 'Added error handling middleware' },
  ],
};

export function analyzeEndpoint(url: string): { latency: number; statusCode: number; riskScore: number; prediction: string } {
  const hash = url.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const latency = 80 + (hash % 400);
  const riskScore = Math.min(99, Math.max(10, Math.round(latency / 5 + (hash % 30))));
  
  let statusCode = 200;
  let prediction = 'Normal system behavior';
  
  if (latency > 350) {
    statusCode = 500;
    prediction = 'Failure predicted in 15 mins';
  } else if (latency > 250) {
    statusCode = 200;
    prediction = 'Latency increasing — monitor closely';
  } else if (url.includes('auth')) {
    statusCode = 401;
    prediction = 'Authentication issues detected';
  }
  
  return { latency, statusCode, riskScore, prediction };
}

export function analyzeScreenshot(_filename: string): { errorTitle: string; severity: 'critical' | 'warning' | 'info'; rootCause: string; fix: string; confidence: number; explanation: string } {
  return {
    errorTitle: 'Element Not Found: #submit-button',
    severity: 'critical',
    rootCause: 'DOM element selector changed after UI update. The button ID was renamed from "submit-button" to "btn-submit" in the latest deployment.',
    fix: `// Updated locator\nI.click("//button[@id='btn-submit']");\n// Or use data-testid for stability\nI.click('[data-testid=\"submit-btn\"]');`,
    confidence: 92,
    explanation: 'The automated test failed because the submit button\'s HTML ID attribute was changed during a recent frontend deployment. The test script was still referencing the old ID.',
  };
}

export function analyzeJson(json: string): { errorTitle: string; statusCode: string; severity: 'critical' | 'warning' | 'info'; rootCause: string; fix: string; confidence: number; explanation: string; errorType: string } | null {
  try {
    const parsed = JSON.parse(json);
    const error = parsed.error || parsed.message || parsed.detail || 'Unknown error';
    const status = parsed.status || parsed.statusCode || parsed.code || '500';
    const statusStr = String(status);
    
    let severity: 'critical' | 'warning' | 'info' = 'warning';
    let rootCause = 'Server returned an error response';
    let fix = '// Check server logs for detailed error trace';
    let explanation = 'The API returned an error response.';
    
    if (statusStr.startsWith('5')) {
      severity = 'critical';
      rootCause = 'Internal server error — likely a backend exception or database issue';
      fix = '// Check application logs\n// Verify database connectivity\n// Review recent deployments for breaking changes';
      explanation = 'The server encountered an internal error. This is typically caused by unhandled exceptions, database failures, or misconfiguration.';
    } else if (statusStr === '401' || statusStr === '403') {
      severity = 'warning';
      rootCause = 'Authentication/authorization failure — invalid or expired credentials';
      fix = '// Refresh auth token\nawait authService.refreshToken();\n// Retry the request';
      explanation = 'The request was rejected due to invalid authentication credentials. The token may have expired.';
    } else if (statusStr === '404') {
      severity = 'info';
      rootCause = 'Resource not found — endpoint may have been moved or deleted';
      fix = '// Verify the API endpoint URL\n// Check API documentation for updated routes';
      explanation = 'The requested resource could not be found. The API route may have changed.';
    }
    
    return { errorTitle: `${statusStr} — ${error}`, statusCode: statusStr, severity, rootCause, fix, confidence: 78 + Math.floor(Math.random() * 18), explanation, errorType: statusStr.substring(0, 3) };
  } catch {
    return null;
  }
}

import React, { useState } from 'react';
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, ScatterChart, Scatter, ZAxis 
} from "recharts";
import { 
  TrendingDown, Shield, Zap, Info, Trophy, CheckCircle2, 
  Plug, Wrench, Cloud, Cpu, Activity, DollarSign, Sparkles, Target,
  XCircle, 
  Settings // <--- Added missing import here
} from "lucide-react";

// Inline InsightBlock Component
const InsightBlock = ({ variant = "default", children }: { variant?: "default" | "warning" | "success", children: React.ReactNode }) => {
  const styles = {
    default: "bg-blue-50 border-blue-200 text-blue-900",
    warning: "bg-amber-50 border-amber-200 text-amber-900",
    success: "bg-emerald-50 border-emerald-200 text-emerald-900"
  };
  
  const iconColors = {
    default: "text-blue-600",
    warning: "text-amber-600",
    success: "text-emerald-600"
  };

  return (
    <div className={`p-4 rounded-lg border-l-4 ${styles[variant]} flex gap-3 text-sm leading-relaxed shadow-sm`}>
      <Info className={`w-5 h-5 shrink-0 ${iconColors[variant]}`} />
      <div>{children}</div>
    </div>
  );
};

interface CategoryAnalysisProps {
  id: string;
  title: string;
  vendors: string[]; // [Vendor A, Vendor B, Vendor C]
}

export function CategoryAnalysis({ id, title, vendors }: CategoryAnalysisProps) {
  // State for Trade-off Section Toggle
  const [tradeoffScenario, setTradeoffScenario] = useState<"cost" | "innovation">("innovation");

  // --- MOCK DATA ---
  const featureData = [
    { name: "Native Capabilities", [vendors[0]]: 88, [vendors[1]]: 72, [vendors[2]]: 65 },
    { name: "Configurable", [vendors[0]]: 10, [vendors[1]]: 18, [vendors[2]]: 25 },
    { name: "Custom Code", [vendors[0]]: 2,  [vendors[1]]: 10, [vendors[2]]: 15 },
  ];

  const tcoData = [
    { year: "Year 0", [vendors[0]]: 140, [vendors[1]]: 110, [vendors[2]]: 160 },
    { year: "Year 1", [vendors[0]]: 240, [vendors[1]]: 210, [vendors[2]]: 280 },
    { year: "Year 2", [vendors[0]]: 340, [vendors[1]]: 310, [vendors[2]]: 420 },
    { year: "Year 3", [vendors[0]]: 440, [vendors[1]]: 410, [vendors[2]]: 560 },
  ];

  const costStructures = [
    { vendor: vendors[0], data: [{ name: "License", value: 50 }, { name: "Imp.", value: 30 }, { name: "Support", value: 20 }] },
    { vendor: vendors[1], data: [{ name: "License", value: 40 }, { name: "Imp.", value: 45 }, { name: "Support", value: 15 }] },
    { vendor: vendors[2], data: [{ name: "License", value: 60 }, { name: "Imp.", value: 25 }, { name: "Support", value: 15 }] },
  ];

  const PIE_COLORS = ["#3b82f6", "#10b981", "#f59e0b"]; // Blue, Emerald, Amber
  const pieLegend = [
     { name: "License", color: "#3b82f6" },
     { name: "Implementation", color: "#10b981" },
     { name: "Support", color: "#f59e0b" }
  ];
  
  const fitScores = [
    { vendor: vendors[0], score: 92, verdict: "Recommended" },
    { vendor: vendors[1], score: 84, verdict: "Contender" },
    { vendor: vendors[2], score: 76, verdict: "Lagging" },
  ];

  // Data for Technical Fit
  const integrations = [
    { name: "Slack / Teams", v1: "Native", v2: "API", v3: "API" },
    { name: "Salesforce CRM", v1: "Native", v2: "Native", v3: "API" },
    { name: "ERP (SAP/Oracle)", v1: "Native", v2: "Native", v3: "Native" },
    { name: "Identity (Okta)", v1: "Native", v2: "API", v3: "None" },
  ];

  const techMetrics = [
    { metric: "Cloud Security", v1: 98, v2: 92, v3: 88, icon: Cloud },
    { metric: "API Maturity", v1: 95, v2: 85, v3: 78, icon: Cpu },
    { metric: "Uptime SLA", v1: 99.9, v2: 99.5, v3: 99.0, icon: Activity },
  ];

  const tradeoffData = [
    { vendor: vendors[0], x: 85, y: 90, z: 100, fill: "#1e293b" }, // High Fit, High Ease
    { vendor: vendors[1], x: 70, y: 60, z: 80, fill: "#06b6d4" },  // Med Fit, Med Ease
    { vendor: vendors[2], x: 50, y: 40, z: 60, fill: "#f59e0b" },  // Low Fit, Low Ease
  ];

  return (
    <div className="space-y-16 py-12 border-b-2 border-slate-100 last:border-0">
      
      {/* SECTION HEADER */}
      <div className="flex items-center gap-4 mb-8">
        <div className="h-12 w-3 bg-blue-600 rounded-r-md"></div>
        <div>
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
          <p className="text-slate-500 mt-1">Deep-dive comparison across top 3 candidates</p>
        </div>
      </div>

      {/* 1. FEATURE COVERAGE */}
      <div id={`${id}-features`} className="scroll-mt-32">
        <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
           <Zap className="w-6 h-6 text-emerald-500" /> 1. Feature Coverage Breakdown
        </h3>
        <Card className="p-8 shadow-sm">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={featureData} layout="vertical" barSize={36}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis dataKey="name" type="category" width={140} tick={{fontSize: 14, fontWeight: 600, fill: '#475569'}} />
              <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
              <Legend wrapperStyle={{paddingTop: '20px'}} iconType="circle" />
              <Bar dataKey={vendors[0]} fill="#1e293b" stackId="a" radius={[0, 0, 0, 0]} name={vendors[0]} />
              <Bar dataKey={vendors[1]} fill="#06b6d4" stackId="b" radius={[0, 0, 0, 0]} name={vendors[1]} />
              <Bar dataKey={vendors[2]} fill="#f59e0b" stackId="c" radius={[0, 4, 4, 0]} name={vendors[2]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-8">
             <InsightBlock>
               <strong>Insight:</strong> {vendors[0]} leads with 88% Native capability, minimizing technical debt compared to {vendors[2]}.
             </InsightBlock>
          </div>
        </Card>
      </div>

      {/* 2. FINANCIAL ANALYSIS */}
      <div id={`${id}-tco`} className="scroll-mt-32">
        <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
           <TrendingDown className="w-6 h-6 text-blue-500" /> 2. Financial Analysis (TCO)
        </h3>
        <div className="space-y-8">
           <Card className="p-8 shadow-sm">
              <h4 className="text-lg font-semibold text-slate-700 mb-6">Cumulative 3-Year Spend</h4>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={tcoData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}k`} tick={{fill: '#64748b'}} />
                  <RechartsTooltip formatter={(val) => `$${val}k`} />
                  <Legend />
                  <Line type="monotone" dataKey={vendors[0]} stroke="#1e293b" strokeWidth={3} />
                  <Line type="monotone" dataKey={vendors[1]} stroke="#06b6d4" strokeWidth={3} />
                  <Line type="monotone" dataKey={vendors[2]} stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
           </Card>

           <Card className="p-8 shadow-sm">
              <h4 className="text-lg font-semibold text-slate-700 mb-6">Cost Structure Comparison</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {costStructures.map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-40 w-full relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={item.data} dataKey="value" innerRadius={40} outerRadius={70} paddingAngle={2}>
                            {item.data.map((entry, i) => <Cell key={`cell-${i}`} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                          </Pie>
                          <RechartsTooltip />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="text-xs font-bold text-slate-500">{idx === 0 ? '$440k' : idx === 1 ? '$410k' : '$560k'}</span>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-slate-800 mt-2">{item.vendor}</div>
                  </div>
                ))}
              </div>
              
              {/* LEGEND */}
              <div className="flex justify-center gap-6 mt-6 pt-4 border-t border-slate-100">
                {pieLegend.map((item, i) => (
                   <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></span>
                      <span>{item.name}</span>
                   </div>
                ))}
              </div>
           </Card>
        </div>
      </div>

      {/* 3. RISK MATRIX */}
      <div id={`${id}-risk`} className="scroll-mt-32">
        <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
           <Shield className="w-6 h-6 text-amber-500" /> 3. Traditional Risk Matrix
        </h3>
        <Card className="p-8 shadow-sm">
           <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
             <div className="grid grid-cols-2 gap-4 h-80">
                <div className="bg-green-100/50 border-2 border-green-200 rounded-lg flex flex-col items-center justify-center relative p-4 hover:bg-green-100 transition-colors">
                   <span className="text-xs text-green-700 font-bold uppercase tracking-wider mb-2">Monitor (Low/Low)</span>
                   <Badge className="bg-white text-emerald-700 border-emerald-200 shadow-sm">{vendors[0]}</Badge>
                </div>
                <div className="bg-yellow-100/50 border-2 border-yellow-200 rounded-lg flex flex-col items-center justify-center relative p-4 hover:bg-yellow-100 transition-colors">
                    <span className="text-xs text-yellow-700 font-bold uppercase tracking-wider mb-2">Manage (High/Low)</span>
                    <Badge className="bg-white text-amber-700 border-amber-200 shadow-sm">{vendors[1]}</Badge>
                </div>
                <div className="bg-yellow-100/50 border-2 border-yellow-200 rounded-lg flex flex-col items-center justify-center relative p-4 hover:bg-yellow-100 transition-colors">
                     <span className="text-xs text-yellow-700 font-bold uppercase tracking-wider mb-2">Mitigate (Low/High)</span>
                </div>
                <div className="bg-red-100/50 border-2 border-red-200 rounded-lg flex flex-col items-center justify-center relative p-4 hover:bg-red-100 transition-colors">
                    <span className="text-xs text-red-700 font-bold uppercase tracking-wider mb-2">Critical (High/High)</span>
                    <Badge className="bg-white text-red-700 border-red-200 shadow-sm">{vendors[2]}</Badge>
                </div>
             </div>
             <div className="flex justify-between mt-4 px-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                <span>Low Probability</span>
                <span>High Probability</span>
             </div>
           </div>
        </Card>
      </div>

      {/* 4. COMPLIANCE CHECKLIST */}
      <div id={`${id}-compliance`} className="scroll-mt-32">
        <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
           <Shield className="w-6 h-6 text-blue-500" /> 4. Compliance Checklist
        </h3>
        <Card className="p-0 overflow-hidden shadow-sm">
          <div className="grid grid-cols-4 bg-slate-100 p-4 border-b border-slate-200 font-bold text-sm text-slate-700">
             <div>Requirement</div>
             <div className="text-center">{vendors[0]}</div>
             <div className="text-center">{vendors[1]}</div>
             <div className="text-center">{vendors[2]}</div>
          </div>
          <div className="divide-y divide-slate-100">
            {[
              { label: "GDPR Ready", v1: true, v2: true, v3: false },
              { label: "SOC2 Type II", v1: true, v2: false, v3: true },
              { label: "ISO 27001", v1: true, v2: true, v3: true },
              { label: "Local Data Center", v1: true, v2: false, v3: false },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-4 p-4 items-center hover:bg-slate-50 transition-colors">
                <span className="font-medium text-slate-700 text-sm">{row.label}</span>
                <div className="flex justify-center">{row.v1 ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-red-400" />}</div>
                <div className="flex justify-center">{row.v2 ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-red-400" />}</div>
                <div className="flex justify-center">{row.v3 ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-red-400" />}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 5. TECHNICAL FIT */}
      <div id={`${id}-integration`} className="scroll-mt-32">
        <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
           <Settings className="w-6 h-6 text-slate-600" /> 5. Technical Compatibility
        </h3>
        <Card className="p-8 shadow-sm">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
             {/* LEFT: Integration Table */}
             <div>
                <h4 className="flex items-center gap-2 text-lg font-semibold text-slate-700 mb-6">
                  <Plug className="w-5 h-5 text-blue-500" /> Integration Architecture
                </h4>
                <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
                   {integrations.map((item, idx) => (
                     <div key={idx} className="flex items-center justify-between p-4 border-b border-slate-200 last:border-0 hover:bg-white transition-colors">
                       <div className="font-medium text-slate-700 text-sm">{item.name}</div>
                       <div className="flex gap-2">
                          {[item.v1, item.v2, item.v3].map((status, vIdx) => (
                             <Badge key={vIdx} className={`text-[10px] w-16 justify-center ${
                               status === 'Native' ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' :
                               status === 'API' ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' :
                               'bg-slate-200 text-slate-500 hover:bg-slate-300'
                             }`}>
                               {status}
                             </Badge>
                          ))}
                       </div>
                     </div>
                   ))}
                   <div className="flex justify-end gap-6 p-2 bg-slate-100 text-[10px] text-slate-500 font-mono uppercase">
                      <span className="w-16 text-center">{vendors[0]}</span>
                      <span className="w-16 text-center">{vendors[1]}</span>
                      <span className="w-16 text-center">{vendors[2]}</span>
                   </div>
                </div>
             </div>

             {/* RIGHT: Tech Readiness Cards */}
             <div>
               <h4 className="flex items-center gap-2 text-lg font-semibold text-slate-700 mb-6">
                  <Wrench className="w-5 h-5 text-purple-500" /> Technical Readiness
                </h4>
                <div className="space-y-4">
                   {techMetrics.map((item, idx) => (
                     <div key={idx} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <div className="p-2 bg-slate-50 rounded-lg">
                              <item.icon className="w-5 h-5 text-slate-500" />
                           </div>
                           <span className="font-medium text-slate-700">{item.metric}</span>
                        </div>
                        <div className="flex gap-4 text-sm font-bold">
                           <span className={item.v1 > 95 ? "text-emerald-600" : "text-slate-600"}>{item.v1}</span>
                           <span className="text-slate-300">|</span>
                           <span className={item.v2 > 95 ? "text-emerald-600" : "text-slate-600"}>{item.v2}</span>
                           <span className="text-slate-300">|</span>
                           <span className={item.v3 > 95 ? "text-emerald-600" : "text-slate-600"}>{item.v3}</span>
                        </div>
                     </div>
                   ))}
                </div>
                
                <div className="mt-6">
                  <InsightBlock variant="default">
                     <strong>Tech Fit:</strong> {vendors[0]} offers the most mature API ecosystem (GraphQL support), ensuring lower integration costs for your IT team.
                  </InsightBlock>
                </div>
             </div>
           </div>
        </Card>
      </div>

      {/* 6. BALANCE OF PRIORITIES */}
      <div id={`${id}-priorities`} className="scroll-mt-32">
         <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Target className="w-6 h-6 text-red-500" /> 6. Balance of Priorities
         </h3>
         <Card className="p-8 shadow-lg border-t-4 border-t-slate-800">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
               <div>
                  <h2 className="text-3xl text-[#1e3a8a] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    The Strategic Trade-Off
                  </h2>
                  <p className="text-slate-500 text-sm">Select a scenario to analyze long-term impact</p>
               </div>
               <div className="bg-slate-100 p-1 rounded-lg flex items-center">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setTradeoffScenario("cost")}
                    className={`${tradeoffScenario === "cost" ? "bg-white shadow-sm text-slate-900" : "text-slate-500"} px-4 rounded-md transition-all`}
                  >
                    <DollarSign className="w-4 h-4 mr-2" /> Cost-First View
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setTradeoffScenario("innovation")}
                    className={`${tradeoffScenario === "innovation" ? "bg-white shadow-sm text-blue-700" : "text-slate-500"} px-4 rounded-md transition-all`}
                  >
                    <Sparkles className="w-4 h-4 mr-2" /> Innovation View
                  </Button>
               </div>
            </div>

            {/* Dynamic Content based on Toggle */}
            <div className="bg-slate-50/50 rounded-2xl p-8 border border-slate-100">
               {tradeoffScenario === "cost" ? (
                  <div className="animate-in fade-in duration-300">
                     {/* ADDED: Dynamic Vendor Name (Big) */}
                     <div className="text-4xl font-extrabold text-amber-700 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {vendors[1]} (Cost Winner)
                     </div>
                     
                     <InsightBlock variant="warning">
                        <strong>Cost Warning:</strong> While {vendors[1]} offers the lowest upfront license fee (-15%), 
                        hidden implementation costs will erase these savings by Month 14.
                     </InsightBlock>
                     
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                        <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm text-center">
                           <div className="text-4xl text-emerald-600 mb-2 font-serif">$30k</div>
                           <div className="text-xs text-slate-500 uppercase tracking-wider font-bold">Initial Savings</div>
                        </div>
                        <div className="p-6 bg-white rounded-xl border border-red-200 shadow-sm text-center relative overflow-hidden">
                           <div className="absolute top-0 left-0 w-full h-1 bg-red-400"></div>
                           <div className="text-4xl text-red-600 mb-2 font-serif">+$75k</div>
                           <div className="text-xs text-slate-500 uppercase tracking-wider font-bold">Hidden Costs</div>
                        </div>
                        <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm text-center">
                           <div className="text-4xl text-slate-400 mb-2 font-serif">Low</div>
                           <div className="text-xs text-slate-500 uppercase tracking-wider font-bold">Scalability Score</div>
                        </div>
                     </div>
                  </div>
               ) : (
                  <div className="animate-in fade-in duration-300">
                     {/* ADDED: Dynamic Vendor Name (Big) */}
                     <div className="text-4xl font-extrabold text-blue-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {vendors[0]} (Innovation Winner)
                     </div>

                     <InsightBlock variant="success">
                        <strong>Strategic Win:</strong> Choosing {vendors[0]} aligns with your "Innovation" priority. 
                        Its native AI analytics are projected to generate <strong>$120k</strong> in workforce efficiency gains.
                     </InsightBlock>

                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                        <div className="p-6 bg-white rounded-xl border border-blue-200 shadow-sm text-center">
                           <div className="text-4xl text-blue-600 mb-2 font-serif">98%</div>
                           <div className="text-xs text-slate-500 uppercase tracking-wider font-bold">Innovation Score</div>
                        </div>
                        <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm text-center">
                           <div className="text-4xl text-emerald-600 mb-2 font-serif">High</div>
                           <div className="text-xs text-slate-500 uppercase tracking-wider font-bold">Future Proofing</div>
                        </div>
                         <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm text-center">
                           <div className="text-4xl text-slate-600 mb-2 font-serif">3x</div>
                           <div className="text-xs text-slate-500 uppercase tracking-wider font-bold">Faster Upgrade Cycle</div>
                        </div>
                     </div>
                  </div>
               )}
            </div>
         </Card>
      </div>

      {/* FIT SCORE SUMMARY & RECOMMENDATION */}
      <div className="mt-12 pt-12 border-t border-slate-200">
        <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-2">
           <Trophy className="w-6 h-6 text-yellow-500" /> Category Verdict
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fitScores.map((item, index) => (
            <Card key={index} className={`p-6 relative overflow-hidden transition-all hover:-translate-y-1 ${index === 0 ? 'border-2 border-emerald-500 bg-emerald-50/30 shadow-md' : 'border border-slate-200'}`}>
              {index === 0 && (
                <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] uppercase font-bold px-3 py-1 rounded-bl-lg shadow-sm">
                  Winner
                </div>
              )}
              <div className="flex items-center gap-4 mb-2">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow-inner ${
                  index === 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                }`}>
                  {item.score}
                </div>
                <div>
                  <div className="font-bold text-lg text-slate-900">{item.vendor}</div>
                  {/* ADDED LABEL */}
                  <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-0.5">Fit Score</div>
                </div>
              </div>
              {index === 0 && (
                <div className="mt-4 flex items-start gap-2 text-sm text-emerald-800 bg-white/50 p-2 rounded">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>Best balance of native features and 3-year TCO.</span>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>

    </div>
  );
}
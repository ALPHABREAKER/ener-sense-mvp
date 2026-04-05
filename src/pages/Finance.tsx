import { PieChart as PieChartIcon, TrendingDown, DollarSign, Building2, ShieldCheck, Clock } from "lucide-react";
import { buildings } from "@/data/mockData";
import { formatCurrency } from "@/lib/utils";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend, AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";

export function Finance() {
  const totalSavingsMonthly = buildings.reduce((acc, b) => acc + b.potentialSavings, 0);
  const totalSavingsYearly = totalSavingsMonthly * 12;
  
  const pieData = buildings
    .filter(b => b.potentialSavings > 0)
    .map(b => ({ name: b.name, value: b.potentialSavings }))
    .sort((a, b) => b.value - a.value);

  const COLORS = ['#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe', '#eff6ff'];

  // Simulated ROI data over 12 months
  const roiData = Array.from({ length: 12 }).map((_, i) => {
    const month = i + 1;
    const softwareCost = month * 2500; // Example monthly SaaS cost
    const cumulativeSavings = month > 1 ? (month - 1) * (totalSavingsMonthly * 0.6) : 0; // Assuming 60% of savings are realized starting month 2
    return {
      name: `Mois ${month}`,
      coutLogiciel: softwareCost,
      economiesRealisees: cumulativeSavings
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Vue Exécutive & ROI</h1>
          <p className="text-sm text-slate-500 mt-1">Impact financier du gaspillage énergétique détecté.</p>
        </div>
      </div>

      {/* Value Proposition Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-6 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex-1">
          <h2 className="text-xl font-bold mb-2">Solution non intrusive, ROI rapide</h2>
          <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
            EnerSense exploite vos données existantes sans ajouter de matériel ni modifier vos systèmes de contrôle. 
            Nous identifions les inefficacités opérationnelles pour vous permettre d'agir là où l'impact financier est le plus fort.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col items-center text-center">
            <div className="h-10 w-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center mb-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
            </div>
            <span className="text-xs font-medium text-slate-300">Lecture seule</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="h-10 w-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center mb-2">
              <Clock className="h-5 w-5 text-blue-400" />
            </div>
            <span className="text-xs font-medium text-slate-300">Déploiement rapide</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-center items-center text-center">
          <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
            <DollarSign className="h-6 w-6 text-emerald-600" />
          </div>
          <div className="text-sm font-medium text-slate-500 mb-1">Gaspillage identifié (Mensuel)</div>
          <div className="text-4xl font-bold text-slate-900 mb-2">{formatCurrency(totalSavingsMonthly)}</div>
          <div className="text-sm text-emerald-600 font-medium flex items-center gap-1">
            <TrendingDown className="h-4 w-4" /> Soit {formatCurrency(totalSavingsYearly)} par an
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-center items-center text-center">
          <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
            <PieChartIcon className="h-6 w-6 text-blue-600" />
          </div>
          <div className="text-sm font-medium text-slate-500 mb-1">Temps de retour sur investissement estimé</div>
          <div className="text-4xl font-bold text-slate-900 mb-2">&lt; 3 mois</div>
          <div className="text-sm text-slate-500">Basé sur la correction de 50% des anomalies critiques</div>
        </div>
      </div>

      {/* ROI Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Projection du Retour sur Investissement (12 mois)</h3>
            <p className="text-sm text-slate-500">Comparaison entre le coût de la solution et les économies cumulées (hypothèse de 60% de correction).</p>
          </div>
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={roiData} margin={{ top: 10, right: 10, left: 20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorEconomies" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorCout" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(value) => `$${value / 1000}k`} />
              <RechartsTooltip 
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                formatter={(value: number) => [formatCurrency(value), '']}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Area type="monotone" name="Économies cumulées" dataKey="economiesRealisees" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorEconomies)" />
              <Area type="monotone" name="Coût cumulé du logiciel" dataKey="coutLogiciel" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorCout)" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900 mb-6">Répartition du gaspillage par bâtiment</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip formatter={(value: number) => formatCurrency(value)} />
                <Legend layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900 mb-4">Bâtiments les plus coûteux en gaspillage</h3>
          <div className="space-y-4">
            {pieData.slice(0, 4).map((data, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-slate-50">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                    {idx + 1}
                  </div>
                  <span className="text-sm font-medium text-slate-900">{data.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-900">{formatCurrency(data.value)}/mo</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

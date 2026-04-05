import { 
  Building2, 
  AlertTriangle, 
  TrendingDown, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  Activity,
  ShieldCheck
} from "lucide-react";
import { Link } from "react-router-dom";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from "recharts";
import { buildings, anomalies, energyData, anomalyCategories } from "@/data/mockData";
import { formatCurrency, formatNumber } from "@/lib/utils";

export function Dashboard() {
  const totalSavings = buildings.reduce((acc, b) => acc + b.potentialSavings, 0);
  const criticalCount = anomalies.filter(a => a.priority === "Critique").length;
  const priorityBuildings = buildings.filter(b => b.riskScore > 70).sort((a, b) => b.riskScore - a.riskScore);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Vue d'ensemble du parc</h1>
          <p className="text-sm text-slate-500 mt-1">Bilan hebdomadaire des performances énergétiques et opérationnelles.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500">Dernière analyse : Aujourd'hui, 06:00</span>
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            Générer le rapport
          </button>
        </div>
      </div>

      {/* Read Only Banner */}
      <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex items-center gap-3">
        <ShieldCheck className="h-5 w-5 text-blue-600 flex-shrink-0" />
        <p className="text-sm text-blue-800">
          <strong>Mode Lecture Seule Actif :</strong> L'analyse s'effectue en continu sans aucune perturbation des systèmes de contrôle (BMS/CVC) existants.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Économies potentielles (Mois)</h3>
            <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
              <TrendingDown className="h-4 w-4 text-emerald-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{formatCurrency(totalSavings)}</div>
          <div className="mt-2 text-xs text-emerald-600 flex items-center gap-1 font-medium">
            <TrendingDown className="h-3 w-3" />
            <span>+12% vs semaine dernière</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Anomalies critiques actives</h3>
            <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{criticalCount}</div>
          <div className="mt-2 text-xs text-slate-500 flex items-center gap-1">
            <span>Sur {anomalies.length} anomalies totales</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Bâtiments à vérifier</h3>
            <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center">
              <Building2 className="h-4 w-4 text-amber-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{priorityBuildings.length}</div>
          <div className="mt-2 text-xs text-slate-500 flex items-center gap-1">
            <span>Sur {buildings.length} bâtiments surveillés</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Temps d'analyse évité</h3>
            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
              <Clock className="h-4 w-4 text-blue-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">~24h</div>
          <div className="mt-2 text-xs text-slate-500 flex items-center gap-1">
            <span>Cette semaine</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Profil de charge (24h) vs Modèle attendu</h3>
              <p className="text-sm text-slate-500">Exemple de détection : démarrage anticipé excessif (02:00 au lieu de 06:00).</p>
            </div>
            <select className="text-sm border border-slate-200 rounded-md px-3 py-1.5 bg-slate-50 text-slate-700 outline-none focus:ring-2 focus:ring-blue-500">
              <option>Dernières 24 heures</option>
              <option>7 derniers jours</option>
            </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={energyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActuelle" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAttendue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`${value} kW`, '']}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area type="monotone" name="Appel de puissance réel" dataKey="actuelle" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorActuelle)" />
                <Area type="monotone" name="Modèle attendu (Météo + Occupation)" dataKey="attendue" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorAttendue)" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Buildings List */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-900">Bâtiments prioritaires</h3>
            <Link to="/buildings" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              Voir tout <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex-1 flex flex-col gap-3">
            {priorityBuildings.slice(0, 4).map((building) => (
              <Link 
                key={building.id} 
                to={`/buildings/${building.id}`}
                className="group block p-3 rounded-lg border border-slate-100 bg-slate-50 hover:bg-blue-50 hover:border-blue-100 transition-colors"
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="font-medium text-sm text-slate-900 group-hover:text-blue-700">{building.name}</span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                    Score: {building.riskScore}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span>{building.criticalAnomalies} anomalies critiques</span>
                  <span className="font-medium text-slate-700">{formatCurrency(building.potentialSavings)}/mo</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Anomalies Categories */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900 mb-6">Répartition des anomalies</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={anomalyCategories} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#475569' }} width={120} />
                <Tooltip 
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  formatter={(value: number) => [`${value}%`, 'Proportion']}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Data Quality Overview */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Qualité des données</h3>
              <p className="text-sm text-slate-500">Fiabilité des capteurs et de la télémétrie</p>
            </div>
            <Link to="/data-quality" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Détails
            </Link>
          </div>
          
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700 font-medium">Données valides et fiables</span>
                <span className="text-emerald-600 font-bold">85%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700 font-medium">Données interpolées (bruitées)</span>
                <span className="text-amber-600 font-bold">12%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-amber-400 h-2 rounded-full" style={{ width: '12%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700 font-medium">Données manquantes / Capteurs HS</span>
                <span className="text-red-600 font-bold">3%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: '3%' }}></div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-lg">
                <Activity className="h-5 w-5 text-slate-400 mt-0.5" />
                <p className="text-xs text-slate-600 leading-relaxed">
                  Le système filtre automatiquement les valeurs aberrantes pour réduire les faux positifs. Les anomalies générées ont un niveau de confiance ajusté selon la qualité des données sources.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

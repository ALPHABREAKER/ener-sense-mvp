import { useParams, Link } from "react-router-dom";
import { 
  Building2, 
  ArrowLeft, 
  AlertTriangle, 
  TrendingDown, 
  Activity, 
  CheckCircle2,
  Calendar,
  Thermometer,
  Wind
} from "lucide-react";
import { buildings, anomalies, energyData } from "@/data/mockData";
import { formatCurrency } from "@/lib/utils";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export function BuildingDetail() {
  const { id } = useParams();
  const building = buildings.find(b => b.id === id) || buildings[0];
  const buildingAnomalies = anomalies.filter(a => a.buildingId === building.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/buildings" className="p-2 bg-white border border-slate-200 rounded-md text-slate-500 hover:text-slate-700 hover:bg-slate-50 transition-colors">
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{building.name}</h1>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              building.status === 'Actif' ? 'bg-emerald-100 text-emerald-800' :
              building.status === 'À vérifier' ? 'bg-amber-100 text-amber-800' :
              'bg-slate-100 text-slate-800'
            }`}>
              {building.status}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">{building.type} • {building.area} m² • {building.zones} zones</p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Score de risque</div>
          <div className="flex items-end gap-2">
            <div className={`text-3xl font-bold ${building.riskScore > 75 ? 'text-red-600' : building.riskScore > 50 ? 'text-amber-600' : 'text-emerald-600'}`}>
              {building.riskScore}/100
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Économies potentielles</div>
          <div className="text-3xl font-bold text-slate-900">{formatCurrency(building.potentialSavings)}<span className="text-sm text-slate-500 font-normal">/mo</span></div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Anomalies détectées</div>
          <div className="text-3xl font-bold text-slate-900">{buildingAnomalies.length}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Qualité des données</div>
          <div className="text-3xl font-bold text-slate-900">{building.dataQuality}%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold text-slate-900">Profil de charge (24h) vs Modèle attendu</h3>
            <div className="flex gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-xs font-medium text-slate-600">
                <Thermometer className="h-3 w-3" /> Météo intégrée
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-xs font-medium text-slate-600">
                <Calendar className="h-3 w-3" /> Horaires intégrés
              </span>
            </div>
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
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  formatter={(value: number) => [`${value} kW`, '']}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area type="monotone" name="Appel de puissance réel" dataKey="actuelle" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorActuelle)" />
                <Area type="monotone" name="Modèle attendu" dataKey="attendue" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorAttendue)" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Anomalies List */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-900">Anomalies détectées</h3>
          </div>
          <div className="flex-1 flex flex-col gap-3 overflow-y-auto">
            {buildingAnomalies.length > 0 ? (
              buildingAnomalies.map((anomaly) => (
                <Link 
                  key={anomaly.id} 
                  to={`/anomalies/${anomaly.id}`}
                  className="block p-3 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium text-sm text-slate-900">{anomaly.title}</span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      anomaly.priority === 'Critique' ? 'bg-red-100 text-red-800' :
                      anomaly.priority === 'Élevée' ? 'bg-orange-100 text-orange-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {anomaly.priority}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mb-2">{anomaly.zone} • {anomaly.category}</div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Coût estimé:</span>
                    <span className="font-semibold text-slate-900">{formatCurrency(anomaly.estimatedCost)}</span>
                  </div>
                </Link>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center p-6">
                <CheckCircle2 className="h-10 w-10 text-emerald-500 mb-2" />
                <p className="text-sm font-medium text-slate-900">Aucune anomalie détectée</p>
                <p className="text-xs text-slate-500 mt-1">Le fonctionnement semble optimal selon les données actuelles.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recommendations & Data Quality */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900 mb-4">Recommandations d'actions</h3>
          <div className="space-y-4">
            {buildingAnomalies.map((anomaly, idx) => (
              <div key={idx} className="flex gap-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-blue-700 font-bold text-sm">{idx + 1}</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-1">{anomaly.recommendation}</h4>
                  <p className="text-xs text-slate-600 mb-2">Cause probable : {anomaly.probableCause}</p>
                  <div className="flex gap-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-white border border-slate-200 text-slate-600">
                      Impact: {formatCurrency(anomaly.estimatedCost)}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-white border border-slate-200 text-slate-600">
                      Confiance: {anomaly.confidence}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-900">Qualité et validation des données (BMS)</h3>
            <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Score: {building.dataQuality}%</span>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-white">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                <span className="text-sm font-medium text-slate-700">Compteur principal (Main Meter kW)</span>
              </div>
              <span className="text-xs text-slate-500">100% valide</span>
            </div>
            
            <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-white">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                <span className="text-sm font-medium text-slate-700">Sondes de température (DAT / RAT)</span>
              </div>
              <span className="text-xs text-slate-500">98% valide</span>
            </div>

            <div className="flex items-center justify-between p-3 border border-amber-200 rounded-lg bg-amber-50">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-amber-500"></div>
                <span className="text-sm font-medium text-amber-900">État ventilateurs (AHU-SFS)</span>
              </div>
              <div className="text-right">
                <span className="block text-xs font-medium text-amber-700">Données bruitées</span>
                <span className="block text-[10px] text-amber-600">Interpolation appliquée</span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <h4 className="text-sm font-medium text-blue-900 mb-1">Processus de validation</h4>
            <p className="text-xs text-blue-700 leading-relaxed">
              Les données brutes du BMS (Trend Logs) sont nettoyées avant analyse. Les valeurs aberrantes sont ignorées et les données manquantes de courte durée sont interpolées pour éviter les fausses alertes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

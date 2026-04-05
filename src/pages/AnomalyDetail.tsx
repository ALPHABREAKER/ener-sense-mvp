import { useParams, Link } from "react-router-dom";
import { 
  ArrowLeft, 
  AlertTriangle, 
  Clock, 
  DollarSign, 
  Zap, 
  Info,
  CheckCircle2,
  XCircle,
  PlayCircle,
  Cpu
} from "lucide-react";
import { anomalies } from "@/data/mockData";
import { formatCurrency } from "@/lib/utils";

export function AnomalyDetail() {
  const { id } = useParams();
  const anomaly = anomalies.find(a => a.id === id) || anomalies[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/anomalies" className="p-2 bg-white border border-slate-200 rounded-md text-slate-500 hover:text-slate-700 hover:bg-slate-50 transition-colors">
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{anomaly.title}</h1>
            <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${
              anomaly.priority === 'Critique' ? 'bg-red-100 text-red-800' :
              anomaly.priority === 'Élevée' ? 'bg-orange-100 text-orange-800' :
              anomaly.priority === 'Moyenne' ? 'bg-amber-100 text-amber-800' :
              'bg-slate-100 text-slate-800'
            }`}>
              {anomaly.priority}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">{anomaly.buildingName} • {anomaly.zone}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Info */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Description du constat</h3>
            <p className="text-slate-700 leading-relaxed mb-6">
              La zone <strong>{anomaly.zone}</strong> du bâtiment <strong>{anomaly.buildingName}</strong> présente un fonctionnement anormal. 
              Le système a détecté une incohérence majeure entre l'état des équipements et les besoins réels du bâtiment.
              Cette situation se répète de façon {anomaly.frequency.toLowerCase()} depuis le {anomaly.startDate}.
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
              <div>
                <div className="text-xs text-slate-500 mb-1 flex items-center gap-1"><DollarSign className="h-3 w-3"/> Coût estimé</div>
                <div className="font-semibold text-slate-900">{formatCurrency(anomaly.estimatedCost)}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Zap className="h-3 w-3"/> Gaspillage</div>
                <div className="font-semibold text-slate-900">{anomaly.energyImpact}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Clock className="h-3 w-3"/> Durée</div>
                <div className="font-semibold text-slate-900">{anomaly.duration}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Info className="h-3 w-3"/> Confiance</div>
                <div className="font-semibold text-slate-900">{anomaly.confidence}%</div>
              </div>
            </div>
          </div>

          {/* Logic Explanation */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900 mb-4">Pourquoi le système a détecté ceci (Logique BMS)</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-slate-50">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-slate-400" />
                  <span className="text-sm font-medium text-slate-700">Point BMS: <code className="bg-white px-1 py-0.5 rounded border border-slate-200 text-xs">AHU-04-SFS</code> (Statut Ventilateur)</span>
                </div>
                <span className="text-sm font-bold text-amber-600">ON (100%)</span>
              </div>
              <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-slate-50">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-slate-400" />
                  <span className="text-sm font-medium text-slate-700">Point BMS: <code className="bg-white px-1 py-0.5 rounded border border-slate-200 text-xs">SCH-04-OCC</code> (Horaire d'occupation)</span>
                </div>
                <span className="text-sm font-bold text-red-600">UNOCCUPIED</span>
              </div>
              <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-slate-50">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-slate-400" />
                  <span className="text-sm font-medium text-slate-700">Point BMS: <code className="bg-white px-1 py-0.5 rounded border border-slate-200 text-xs">OAT</code> (Température extérieure)</span>
                </div>
                <span className="text-sm font-bold text-slate-900">12.5 °C (Modérée)</span>
              </div>
              <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-slate-50">
                <span className="text-sm font-medium text-slate-700">Répétition du motif</span>
                <span className="text-sm font-bold text-slate-900">Forte (&gt; 10 jours)</span>
              </div>
            </div>
            <div className="mt-4 flex items-start gap-3 bg-blue-50 p-3 rounded-lg border border-blue-100">
              <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-blue-800 leading-relaxed">
                Règle déclenchée : <code>EQUIPMENT_ON_DURING_UNOCCUPIED_PERIOD</code>. Le système a vérifié qu'il ne s'agit pas d'un cycle de protection contre le gel (OAT &gt; 5°C) ni d'un démarrage anticipé normal (durée &gt; 2h avant occupation).
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Actions */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900 mb-4">Actions recommandées</h3>
            
            <div className="mb-6">
              <div className="text-sm font-medium text-slate-700 mb-1">Cause probable</div>
              <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">{anomaly.probableCause}</p>
            </div>

            <div className="mb-6">
              <div className="text-sm font-medium text-slate-700 mb-1">Recommandation</div>
              <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">{anomaly.recommendation}</p>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors">
                <PlayCircle className="h-4 w-4" />
                Marquer en cours d'analyse
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Confirmer l'anomalie
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors">
                <XCircle className="h-4 w-4 text-slate-400" />
                Ignorer (Faux positif)
              </button>
            </div>
          </div>

          {/* Context */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900 mb-4">Contexte</h3>
            <div className="space-y-4">
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Statut actuel</div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {anomaly.status}
                </span>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Détecté le</div>
                <div className="text-sm text-slate-900">{anomaly.startDate}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Catégorie</div>
                <div className="text-sm text-slate-900">{anomaly.category}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { CheckSquare, ArrowRight, Clock, Zap, Target, User } from "lucide-react";
import { recommendations } from "@/data/mockData";

export function Recommendations() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Plan d'action suggéré</h1>
          <p className="text-sm text-slate-500 mt-1">Recommandations priorisées basées sur les anomalies détectées.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {recommendations.map((rec) => (
          <div key={rec.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-blue-300 transition-colors">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${
                    rec.urgency === 'Critique' ? 'bg-red-100 text-red-800' :
                    rec.urgency === 'Élevée' ? 'bg-orange-100 text-orange-800' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    Urgence: {rec.urgency}
                  </span>
                  <span className="text-sm text-slate-500">• {rec.buildingName}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">{rec.action}</h3>
                <p className="text-sm text-slate-600 mb-4">Lié à l'anomalie : {rec.anomalyTitle}</p>
                
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-1.5 text-sm">
                    <Target className="h-4 w-4 text-slate-400" />
                    <span className="text-slate-500">Effort:</span>
                    <span className="font-medium text-slate-900">{rec.effort}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm">
                    <Zap className="h-4 w-4 text-slate-400" />
                    <span className="text-slate-500">Impact:</span>
                    <span className="font-medium text-slate-900">{rec.impact}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <span className="text-slate-500">ROI estimé:</span>
                    <span className="font-medium text-slate-900">{rec.roi}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm">
                    <User className="h-4 w-4 text-slate-400" />
                    <span className="text-slate-500">Responsable suggéré:</span>
                    <span className="font-medium text-slate-900">{rec.assignee}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-2 min-w-[140px]">
                <button className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                  Assigner
                </button>
                <button className="w-full flex items-center justify-center px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-md text-sm font-medium hover:bg-slate-50 transition-colors">
                  Voir l'anomalie
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

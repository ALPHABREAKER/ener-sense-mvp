import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, AlertTriangle, ArrowRight } from "lucide-react";
import { anomalies } from "@/data/mockData";
import { formatCurrency } from "@/lib/utils";

export function Anomalies() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAnomalies = anomalies.filter(a => 
    a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.buildingName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Détection des anomalies</h1>
          <p className="text-sm text-slate-500 mt-1">Incohérences énergétiques et opérationnelles détectées.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Rechercher une anomalie, un bâtiment..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <select className="text-sm border border-slate-300 rounded-md px-3 py-2 bg-white text-slate-700 outline-none focus:ring-2 focus:ring-blue-500">
              <option>Toutes les priorités</option>
              <option>Critique</option>
              <option>Élevée</option>
              <option>Moyenne</option>
              <option>Faible</option>
            </select>
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Filter className="h-4 w-4" />
              Plus de filtres
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="p-4">Priorité</th>
                <th className="p-4">Anomalie</th>
                <th className="p-4">Bâtiment & Zone</th>
                <th className="p-4">Catégorie</th>
                <th className="p-4">Impact estimé</th>
                <th className="p-4">Confiance</th>
                <th className="p-4">Statut</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredAnomalies.map((anomaly) => (
                <tr key={anomaly.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                      anomaly.priority === 'Critique' ? 'bg-red-100 text-red-800' :
                      anomaly.priority === 'Élevée' ? 'bg-orange-100 text-orange-800' :
                      anomaly.priority === 'Moyenne' ? 'bg-amber-100 text-amber-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>
                      {anomaly.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-slate-900">{anomaly.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">Depuis le {anomaly.startDate}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-slate-900">{anomaly.buildingName}</div>
                    <div className="text-xs text-slate-500">{anomaly.zone}</div>
                  </td>
                  <td className="p-4 text-sm text-slate-700">{anomaly.category}</td>
                  <td className="p-4">
                    <div className="text-sm font-semibold text-slate-900">{formatCurrency(anomaly.estimatedCost)}</div>
                    <div className="text-xs text-slate-500">{anomaly.energyImpact}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-12 bg-slate-200 rounded-full h-1.5">
                        <div 
                          className={`h-1.5 rounded-full ${anomaly.confidence > 90 ? 'bg-emerald-500' : anomaly.confidence > 70 ? 'bg-amber-500' : 'bg-red-500'}`} 
                          style={{ width: `${anomaly.confidence}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium text-slate-700">{anomaly.confidence}%</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                      anomaly.status === 'Nouveau' ? 'bg-blue-100 text-blue-800' :
                      anomaly.status === 'En cours' ? 'bg-purple-100 text-purple-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>
                      {anomaly.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <Link 
                      to={`/anomalies/${anomaly.id}`}
                      className="inline-flex items-center justify-center p-2 border border-slate-300 shadow-sm text-xs font-medium rounded text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      title="Voir les détails"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

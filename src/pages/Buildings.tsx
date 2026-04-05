import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, ArrowUpDown, Building2, AlertCircle } from "lucide-react";
import { buildings } from "@/data/mockData";
import { formatCurrency } from "@/lib/utils";

export function Buildings() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBuildings = buildings.filter(b => 
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Parc immobilier</h1>
          <p className="text-sm text-slate-500 mt-1">Gérez et surveillez l'ensemble de vos bâtiments.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Rechercher par nom, type..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Filter className="h-4 w-4" />
              Filtres
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="p-4">Bâtiment</th>
                <th className="p-4">Statut</th>
                <th className="p-4 cursor-pointer hover:bg-slate-100 group">
                  <div className="flex items-center gap-1">
                    Score de risque <ArrowUpDown className="h-3 w-3 text-slate-400 group-hover:text-slate-600" />
                  </div>
                </th>
                <th className="p-4 cursor-pointer hover:bg-slate-100 group">
                  <div className="flex items-center gap-1">
                    Économies / mois <ArrowUpDown className="h-3 w-3 text-slate-400 group-hover:text-slate-600" />
                  </div>
                </th>
                <th className="p-4">Anomalies Critiques</th>
                <th className="p-4">Qualité Données</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredBuildings.map((building) => (
                <tr key={building.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                        <Building2 className="h-5 w-5 text-slate-500" />
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">{building.name}</div>
                        <div className="text-xs text-slate-500">{building.type} • {building.zones} zones</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      building.status === 'Actif' ? 'bg-emerald-100 text-emerald-800' :
                      building.status === 'À vérifier' ? 'bg-amber-100 text-amber-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>
                      {building.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${building.riskScore > 75 ? 'bg-red-500' : building.riskScore > 50 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                          style={{ width: `${building.riskScore}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-slate-700">{building.riskScore}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-semibold text-slate-900">{formatCurrency(building.potentialSavings)}</span>
                  </td>
                  <td className="p-4">
                    {building.criticalAnomalies > 0 ? (
                      <div className="flex items-center gap-1.5 text-red-600 font-medium text-sm">
                        <AlertCircle className="h-4 w-4" />
                        {building.criticalAnomalies}
                      </div>
                    ) : (
                      <span className="text-sm text-slate-500">Aucune</span>
                    )}
                  </td>
                  <td className="p-4">
                    <span className={`text-sm font-medium ${building.dataQuality > 80 ? 'text-emerald-600' : building.dataQuality > 60 ? 'text-amber-600' : 'text-red-600'}`}>
                      {building.dataQuality}%
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <Link 
                      to={`/buildings/${building.id}`}
                      className="inline-flex items-center justify-center px-3 py-1.5 border border-slate-300 shadow-sm text-xs font-medium rounded text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      Voir détails
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-slate-200 flex items-center justify-between text-sm text-slate-500">
          <div>Affichage de {filteredBuildings.length} bâtiments</div>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50" disabled>Précédent</button>
            <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50" disabled>Suivant</button>
          </div>
        </div>
      </div>
    </div>
  );
}

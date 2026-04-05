import { Activity, AlertCircle, CheckCircle2, Info, Filter } from "lucide-react";

export function DataQuality() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Qualité et Validation des Données</h1>
          <p className="text-sm text-slate-500 mt-1">Surveillance de l'intégrité des données pour réduire les faux positifs.</p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 flex items-start gap-4">
        <Info className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-sm font-semibold text-blue-900">Pourquoi cette étape est cruciale ?</h3>
          <p className="text-sm text-blue-800 mt-1 leading-relaxed">
            Les données issues des systèmes BMS sont rarement parfaites. Avant toute analyse énergétique, notre pipeline nettoie les données : il filtre les valeurs aberrantes (ex: température à 999°C), interpole les petites coupures de communication, et signale les capteurs défectueux. Cela garantit que les anomalies détectées sont réelles et non causées par un problème informatique.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">85%</div>
          <div className="text-sm font-medium text-slate-500">Données valides et fiables</div>
          <p className="text-xs text-slate-400 mt-2">Prêtes pour l'analyse sans modification</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-amber-100 flex items-center justify-center mb-4">
            <Activity className="h-8 w-8 text-amber-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">12%</div>
          <div className="text-sm font-medium text-slate-500">Données interpolées (Bruitées)</div>
          <p className="text-xs text-slate-400 mt-2">Nettoyées et lissées automatiquement</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-red-100 flex items-center justify-center mb-4">
            <AlertCircle className="h-8 w-8 text-red-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">3%</div>
          <div className="text-sm font-medium text-slate-500">Données manquantes / Rejetées</div>
          <p className="text-xs text-slate-400 mt-2">Capteurs hors ligne ou valeurs aberrantes</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">Capteurs nécessitant une attention</h3>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-300 rounded-md text-xs font-medium text-slate-700 hover:bg-slate-50">
            <Filter className="h-3 w-3" />
            Filtrer
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="p-4">Bâtiment</th>
                <th className="p-4">Point de donnée (Capteur)</th>
                <th className="p-4">Problème identifié</th>
                <th className="p-4">Statut de traitement</th>
                <th className="p-4">Impact sur l'analyse</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="hover:bg-slate-50">
                <td className="p-4 text-sm font-medium text-slate-900">Centre communautaire Rivière</td>
                <td className="p-4 text-sm text-slate-600">Compteur Électrique Principal</td>
                <td className="p-4 text-sm text-red-600 font-medium">Perte de communication (&gt;48h)</td>
                <td className="p-4">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                    Rejeté (Incomplet)
                  </span>
                </td>
                <td className="p-4 text-sm text-slate-500">Analyse suspendue pour ce bâtiment</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-4 text-sm font-medium text-slate-900">École secondaire du Centre</td>
                <td className="p-4 text-sm text-slate-600">Sonde T° Extérieure</td>
                <td className="p-4 text-sm text-amber-600 font-medium">Valeurs aberrantes sporadiques</td>
                <td className="p-4">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800">
                    Interpolé
                  </span>
                </td>
                <td className="p-4 text-sm text-slate-500">Confiance réduite sur les anomalies météo</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-4 text-sm font-medium text-slate-900">Pavillon Jean-Brillant</td>
                <td className="p-4 text-sm text-slate-600">État Ventilateur (Zone B)</td>
                <td className="p-4 text-sm text-amber-600 font-medium">Fréquence irrégulière</td>
                <td className="p-4">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                    Agrégé (Lissé)
                  </span>
                </td>
                <td className="p-4 text-sm text-slate-500">Aucun impact majeur</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

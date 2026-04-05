import { Bell, Settings, AlertTriangle, CheckCircle2 } from "lucide-react";
import { alerts } from "@/data/mockData";

export function Alerts() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Centre d'alertes</h1>
          <p className="text-sm text-slate-500 mt-1">Notifications prioritaires et événements système.</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
          <Settings className="h-4 w-4" />
          Préférences
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div className="flex gap-4">
            <button className="text-sm font-semibold text-blue-600 border-b-2 border-blue-600 pb-1">Toutes</button>
            <button className="text-sm font-medium text-slate-500 hover:text-slate-700 pb-1">Non lues (1)</button>
          </div>
          <button className="text-xs text-slate-500 hover:text-slate-700 font-medium flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Tout marquer comme lu
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {alerts.map((alert) => (
            <div key={alert.id} className={`p-4 flex gap-4 hover:bg-slate-50 transition-colors ${!alert.read ? 'bg-blue-50/30' : ''}`}>
              <div className="mt-1">
                {alert.priority === 'Critique' ? (
                  <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  </div>
                ) : alert.priority === 'Moyenne' ? (
                  <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                  </div>
                ) : (
                  <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <Bell className="h-4 w-4 text-blue-600" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className={`text-sm ${!alert.read ? 'font-semibold text-slate-900' : 'font-medium text-slate-700'}`}>
                    {alert.title}
                  </h4>
                  <span className="text-xs text-slate-500">{alert.date}</span>
                </div>
                <p className="text-sm text-slate-600">{alert.description}</p>
              </div>
              {!alert.read && (
                <div className="flex items-center">
                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Preferences Simulation */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-base font-semibold text-slate-900 mb-4">Vos préférences de notification</h3>
        <div className="space-y-4 max-w-2xl">
          <label className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-slate-50 cursor-pointer hover:bg-slate-100">
            <div>
              <div className="text-sm font-medium text-slate-900">Alertes critiques uniquement</div>
              <div className="text-xs text-slate-500">Ne recevoir un courriel que pour les anomalies critiques.</div>
            </div>
            <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
              <input type="checkbox" name="toggle" id="toggle1" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer" checked readOnly/>
              <label htmlFor="toggle1" className="toggle-label block overflow-hidden h-5 rounded-full bg-blue-600 cursor-pointer"></label>
            </div>
          </label>

          <label className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-slate-50 cursor-pointer hover:bg-slate-100">
            <div>
              <div className="text-sm font-medium text-slate-900">Résumé hebdomadaire</div>
              <div className="text-xs text-slate-500">Recevoir le rapport complet chaque lundi matin.</div>
            </div>
            <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
              <input type="checkbox" name="toggle" id="toggle2" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer" checked readOnly/>
              <label htmlFor="toggle2" className="toggle-label block overflow-hidden h-5 rounded-full bg-blue-600 cursor-pointer"></label>
            </div>
          </label>

          <label className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-slate-50 cursor-pointer hover:bg-slate-100">
            <div>
              <div className="text-sm font-medium text-slate-900">Seuil financier</div>
              <div className="text-xs text-slate-500">Alerte immédiate si l'impact dépasse 5 000 $.</div>
            </div>
            <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
              <input type="checkbox" name="toggle" id="toggle3" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer" checked readOnly/>
              <label htmlFor="toggle3" className="toggle-label block overflow-hidden h-5 rounded-full bg-blue-600 cursor-pointer"></label>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
}

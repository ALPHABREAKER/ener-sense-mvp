import { useState } from "react";
import { User, Building, Bell, Shield, Plug, CheckCircle2 } from "lucide-react";

type Tab = 'profil' | 'organisation' | 'notifications' | 'securite' | 'integrations';

export function Settings() {
  const [activeTab, setActiveTab] = useState<Tab>('profil');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Paramètres</h1>
          <p className="text-sm text-slate-500 mt-1">Configuration de votre compte et de l'organisation.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Settings Navigation */}
        <div className="w-full md:w-64 flex-shrink-0">
          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab('profil')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'profil' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}
            >
              <User className="h-4 w-4" /> Profil
            </button>
            <button 
              onClick={() => setActiveTab('organisation')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'organisation' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}
            >
              <Building className="h-4 w-4" /> Organisation
            </button>
            <button 
              onClick={() => setActiveTab('notifications')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'notifications' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}
            >
              <Bell className="h-4 w-4" /> Notifications
            </button>
            <button 
              onClick={() => setActiveTab('securite')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'securite' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}
            >
              <Shield className="h-4 w-4" /> Sécurité
            </button>
            <button 
              onClick={() => setActiveTab('integrations')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'integrations' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}
            >
              <Plug className="h-4 w-4" /> Intégrations
            </button>
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1 space-y-6">
          
          {/* PROFIL TAB */}
          {activeTab === 'profil' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900">Profil Utilisateur</h2>
                <p className="text-sm text-slate-500">Informations personnelles et préférences d'affichage.</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
                    <input type="text" defaultValue="Jean Dupont" className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Adresse courriel</label>
                    <input type="email" defaultValue="gestionnaire@demo.ca" className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Rôle</label>
                    <input type="text" defaultValue="Gestionnaire Technique" disabled className="w-full px-3 py-2 border border-slate-200 bg-slate-50 rounded-md text-sm text-slate-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Langue</label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Français (Canada)</option>
                      <option>English</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end pt-4">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                    Enregistrer les modifications
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ORGANISATION TAB */}
          {activeTab === 'organisation' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900">Organisation</h2>
                <p className="text-sm text-slate-500">Gérez les détails de votre institution et les bâtiments surveillés.</p>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nom de l'organisation</label>
                  <input type="text" defaultValue="Commission Scolaire Démo" className="w-full max-w-md px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Type d'institution</label>
                  <select className="w-full max-w-md px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Éducation (Scolaire / Universitaire)</option>
                    <option>Santé (Hôpitaux / Cliniques)</option>
                    <option>Gouvernemental</option>
                  </select>
                </div>
                <div className="pt-4 border-t border-slate-200">
                  <h3 className="text-sm font-medium text-slate-900 mb-3">Membres de l'équipe (Aperçu)</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-md">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-xs">JD</div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">Jean Dupont</p>
                          <p className="text-xs text-slate-500">gestionnaire@demo.ca</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium bg-slate-200 text-slate-700 px-2 py-1 rounded">Admin</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-md">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-bold text-xs">MT</div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">Marie Tremblay</p>
                          <p className="text-xs text-slate-500">technicien@demo.ca</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium bg-slate-200 text-slate-700 px-2 py-1 rounded">Technicien</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900">Préférences de notifications</h2>
                <p className="text-sm text-slate-500">Contrôlez quand et comment vous êtes alerté des anomalies.</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-slate-900">Alertes par courriel</h3>
                  
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="mt-1 h-4 w-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">Anomalies critiques immédiates</p>
                      <p className="text-xs text-slate-500">Être notifié dès qu'une anomalie à fort impact financier est détectée.</p>
                    </div>
                  </label>
                  
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="mt-1 h-4 w-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">Rapport hebdomadaire</p>
                      <p className="text-xs text-slate-500">Recevoir le résumé exécutif chaque lundi matin.</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-1 h-4 w-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">Perte de connexion (Qualité des données)</p>
                      <p className="text-xs text-slate-500">Alerte si un bâtiment cesse d'envoyer des données depuis plus de 24h.</p>
                    </div>
                  </label>
                </div>

                <div className="pt-6 border-t border-slate-200">
                  <h3 className="text-sm font-medium text-slate-900 mb-4">Seuil financier d'alerte</h3>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-slate-600">M'alerter si le gaspillage estimé dépasse :</span>
                    <select className="px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>100 $ / mois</option>
                      <option>500 $ / mois</option>
                      <option selected>1 000 $ / mois</option>
                      <option>5 000 $ / mois</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECURITE TAB */}
          {activeTab === 'securite' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900">Sécurité et Accès</h2>
                <p className="text-sm text-slate-500">Gérez la sécurité de votre compte et l'authentification.</p>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-slate-900 mb-4">Mot de passe</h3>
                  <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-md text-sm font-medium hover:bg-slate-50 transition-colors">
                    Changer le mot de passe
                  </button>
                </div>
                
                <div className="pt-6 border-t border-slate-200">
                  <h3 className="text-sm font-medium text-slate-900 mb-4">Authentification à deux facteurs (2FA)</h3>
                  <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">Protéger votre compte</p>
                      <p className="text-xs text-slate-500 mt-1">Ajoute une couche de sécurité supplémentaire lors de la connexion.</p>
                    </div>
                    <button className="px-4 py-2 bg-slate-800 text-white rounded-md text-sm font-medium hover:bg-slate-900 transition-colors">
                      Activer 2FA
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200">
                  <div className="flex items-start gap-3 bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <Shield className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium text-blue-900">Engagement de sécurité (Lecture seule)</h4>
                      <p className="text-xs text-blue-800 mt-1 leading-relaxed">
                        EnerSense est conçu selon le principe du moindre privilège. L'application et ses connecteurs n'ont <strong>aucun droit d'écriture</strong> sur vos systèmes de gestion de bâtiment (BMS/CVC). Les données sont chiffrées en transit et au repos.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* INTEGRATIONS TAB */}
          {activeTab === 'integrations' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900">Intégrations (Aperçu)</h2>
                <p className="text-sm text-slate-500">Connecteurs de données disponibles dans la version complète.</p>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 border border-emerald-200 bg-emerald-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-white rounded flex items-center justify-center font-bold text-emerald-600 text-xs shadow-sm border border-emerald-100">API</div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-900">API BMS (Lecture seule)</h4>
                      <p className="text-xs text-slate-500">Connexion directe aux systèmes de gestion existants.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span className="text-xs font-medium text-emerald-700">Connecté</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-slate-100 rounded flex items-center justify-center font-bold text-slate-500 text-xs">CSV</div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-900">Import CSV / Excel</h4>
                      <p className="text-xs text-slate-500">Importation manuelle d'historiques de consommation.</p>
                    </div>
                  </div>
                  <button className="px-3 py-1.5 border border-slate-300 rounded text-xs font-medium text-slate-700 hover:bg-slate-50">Configurer</button>
                </div>

                <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-slate-100 rounded flex items-center justify-center font-bold text-slate-500 text-xs">BACnet</div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-900">Passerelle BACnet IP</h4>
                      <p className="text-xs text-slate-500">Découverte automatique des points de données.</p>
                    </div>
                  </div>
                  <button className="px-3 py-1.5 border border-slate-300 rounded text-xs font-medium text-slate-700 hover:bg-slate-50">Configurer</button>
                </div>
                
                <div className="mt-4 p-3 bg-amber-50 border border-amber-100 rounded-md">
                  <p className="text-xs text-amber-800 text-center">
                    Ceci est un environnement de démonstration. Les intégrations réelles ne sont pas actives.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

import { Download, FileText, TrendingDown, AlertTriangle, Building2, Calendar } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Rapports Hebdomadaires</h1>
          <p className="text-sm text-slate-500 mt-1">Bilans périodiques pour une gestion proactive sans surcharge d'alertes.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
          <Download className="h-4 w-4" />
          Exporter PDF
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Report Header */}
        <div className="bg-slate-900 text-white p-8">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold mb-2">Bilan Énergétique et Opérationnel</h2>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Calendar className="h-4 w-4" />
                Semaine du 30 Mars au 5 Avril 2026
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-400 mb-1">Généré pour</div>
              <div className="font-medium">Direction des immeubles</div>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-10">
          {/* Executive Summary */}
          <section>
            <h3 className="text-lg font-semibold text-slate-900 border-b border-slate-200 pb-2 mb-4">1. Résumé Exécutif</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <div className="text-sm text-slate-500 mb-1">Économies Potentielles Identifiées</div>
                <div className="text-2xl font-bold text-slate-900">{formatCurrency(31950)}</div>
                <div className="text-xs text-emerald-600 flex items-center gap-1 mt-1 font-medium">
                  <TrendingDown className="h-3 w-3" /> -5% vs semaine dernière
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <div className="text-sm text-slate-500 mb-1">Nouvelles Anomalies Critiques</div>
                <div className="text-2xl font-bold text-slate-900">4</div>
                <div className="text-xs text-red-600 flex items-center gap-1 mt-1 font-medium">
                  Nécessitent une action rapide
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <div className="text-sm text-slate-500 mb-1">Bâtiments Analysés</div>
                <div className="text-2xl font-bold text-slate-900">6 / 6</div>
                <div className="text-xs text-slate-500 flex items-center gap-1 mt-1 font-medium">
                  Qualité moyenne des données : 81%
                </div>
              </div>
            </div>
          </section>

          {/* Top Priorities */}
          <section>
            <h3 className="text-lg font-semibold text-slate-900 border-b border-slate-200 pb-2 mb-4">2. Top 3 des priorités d'action</h3>
            <div className="space-y-4">
              <div className="flex gap-4 p-4 border border-red-100 bg-red-50/50 rounded-lg">
                <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-red-700 font-bold">1</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-slate-900">École secondaire du Centre - Salle 204</h4>
                    <span className="font-bold text-slate-900">{formatCurrency(8450)}</span>
                  </div>
                  <p className="text-sm text-slate-700 mt-1">Chauffage actif de 19h à 7h sans occupation prévue. Erreur probable d'horaire HVAC.</p>
                  <div className="mt-2 text-sm font-medium text-blue-600">Action: Vérifier l'horaire HVAC de la zone 204</div>
                </div>
              </div>

              <div className="flex gap-4 p-4 border border-orange-100 bg-orange-50/50 rounded-lg">
                <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-700 font-bold">2</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-slate-900">Pavillon Jean-Brillant - Aile B</h4>
                    <span className="font-bold text-slate-900">{formatCurrency(4200)}</span>
                  </div>
                  <p className="text-sm text-slate-700 mt-1">Ventilation active 48h durant le week-end. Dérogation manuelle potentiellement non annulée.</p>
                  <div className="mt-2 text-sm font-medium text-blue-600">Action: Confirmer l'occupation réelle du bâtiment le week-end</div>
                </div>
              </div>

              <div className="flex gap-4 p-4 border border-amber-100 bg-amber-50/50 rounded-lg">
                <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-amber-700 font-bold">3</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-slate-900">Cégep du Quartier - Gymnase</h4>
                    <span className="font-bold text-slate-900">{formatCurrency(1800)}</span>
                  </div>
                  <p className="text-sm text-slate-700 mt-1">Consommation anormale par rapport à la météo. Sonde de température extérieure possiblement défectueuse.</p>
                  <div className="mt-2 text-sm font-medium text-blue-600">Action: Valider le calibrage du capteur de température</div>
                </div>
              </div>
            </div>
          </section>

          {/* System Health */}
          <section>
            <h3 className="text-lg font-semibold text-slate-900 border-b border-slate-200 pb-2 mb-4">3. Santé du système de données</h3>
            <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-slate-900">Centre communautaire Rivière</h4>
                  <p className="text-sm text-slate-600 mt-1">Perte de communication avec le compteur principal depuis plus de 48h. L'analyse énergétique est suspendue pour ce bâtiment jusqu'au rétablissement de la connexion.</p>
                </div>
              </div>
            </div>
          </section>
        </div>
        
        <div className="bg-slate-50 p-4 border-t border-slate-200 text-center text-xs text-slate-500">
          Ce rapport est généré automatiquement par EnerSense. Les coûts sont des estimations basées sur les tarifs moyens configurés.
        </div>
      </div>
    </div>
  );
}

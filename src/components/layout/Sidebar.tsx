import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  Building2, 
  AlertTriangle, 
  Activity, 
  FileText, 
  CheckSquare, 
  PieChart, 
  Bell, 
  Settings,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Tableau de bord", path: "/" },
  { icon: Building2, label: "Bâtiments", path: "/buildings" },
  { icon: AlertTriangle, label: "Anomalies", path: "/anomalies" },
  { icon: Activity, label: "Qualité des données", path: "/data-quality" },
  { icon: FileText, label: "Rapports", path: "/reports" },
  { icon: CheckSquare, label: "Recommandations", path: "/recommendations" },
  { icon: PieChart, label: "Vue Propriétaire", path: "/finance" },
];

const bottomNavItems = [
  { icon: Bell, label: "Alertes", path: "/alerts" },
  { icon: Settings, label: "Paramètres", path: "/settings" },
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen fixed left-0 top-0 z-20">
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <div className="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
          <Activity className="h-6 w-6 text-blue-500" />
          <span>EnerSense B2B</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-1">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-3">Menu Principal</div>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
                isActive 
                  ? "bg-blue-600/10 text-blue-400" 
                  : "hover:bg-slate-800 hover:text-white"
              )
            }
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}

        <div className="mt-8 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-3">Système</div>
        {bottomNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
                isActive 
                  ? "bg-blue-600/10 text-blue-400" 
                  : "hover:bg-slate-800 hover:text-white"
              )
            }
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-medium text-white">
            GT
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">Gestionnaire</span>
            <span className="text-xs text-slate-500">Lecture seule</span>
          </div>
        </div>
        <NavLink 
          to="/login"
          className="flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white w-full"
        >
          <LogOut className="h-5 w-5" />
          Déconnexion
        </NavLink>
      </div>
    </aside>
  );
}

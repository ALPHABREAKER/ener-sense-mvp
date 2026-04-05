/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Buildings } from "./pages/Buildings";
import { BuildingDetail } from "./pages/BuildingDetail";
import { Anomalies } from "./pages/Anomalies";
import { AnomalyDetail } from "./pages/AnomalyDetail";
import { DataQuality } from "./pages/DataQuality";
import { Reports } from "./pages/Reports";
import { Recommendations } from "./pages/Recommendations";
import { Finance } from "./pages/Finance";
import { Alerts } from "./pages/Alerts";
import { Settings } from "./pages/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="buildings" element={<Buildings />} />
          <Route path="buildings/:id" element={<BuildingDetail />} />
          <Route path="anomalies" element={<Anomalies />} />
          <Route path="anomalies/:id" element={<AnomalyDetail />} />
          <Route path="data-quality" element={<DataQuality />} />
          <Route path="reports" element={<Reports />} />
          <Route path="recommendations" element={<Recommendations />} />
          <Route path="finance" element={<Finance />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

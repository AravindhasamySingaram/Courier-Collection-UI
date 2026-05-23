import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import DashboardLayout from "./layouts/DashboardLayout";

import Home from "./pages/Home";
import AddCourier from "./pages/AddCourier";
import Dashboard from "./pages/Dashboard";
import TrackingPage from "./pages/TrackingPage";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          {/* <Route path="/track" element={<TrackingPage />} /> */}
        </Route>

        {/* Courier Entry (can be public or staff-based depending on your design) */}
        {/* <Route path="/add-courier" element={<AddCourier />} /> */}

        {/* Staff Dashboard */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/track" element={<TrackingPage />} />
          <Route path="/add-courier" element={<AddCourier />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
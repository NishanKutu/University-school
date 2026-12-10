import { Routes, Route } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import AdminLayout from "@/layouts/AdminLayout";
import Home from "@/pages/Home";
import Events from "@/pages/Events";
import Contact from "@/pages/Contact";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminEventsDashboard from "@/pages/admin/AdminEventsDashboard";
import AdminContactDashboard from "@/pages/admin/AdminContactDashboard";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Standalone Full-Viewport Hero Route */}
      <Route path="/events" element={<Events />} />

      {/* Public School Website Routes (with Navbar & Footer) */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route
          path="/academics"
          element={
            <div className="p-6">
              <h1>Academics</h1>
            </div>
          }
        />
        <Route
          path="/admissions"
          element={
            <div className="p-6">
              <h1>Admissions</h1>
            </div>
          }
        />
        <Route
          path="/faculty"
          element={
            <div className="p-6">
              <h1>Faculty</h1>
            </div>
          }
        />
        <Route
          path="/library"
          element={
            <div className="p-6">
              <h1>Library</h1>
            </div>
          }
        />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Admin Dashboard Routes (Separate layout without public Navbar/Footer) */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="events" element={<AdminEventsDashboard />} />
        <Route path="contact" element={<AdminContactDashboard />} />
      </Route>

      {/* 404 Fallback */}
      <Route
        path="*"
        element={
          <div className="flex min-h-[60vh] items-center justify-center">
            <h1 className="text-2xl font-semibold">404 — Page Not Found</h1>
          </div>
        }
      />
    </Routes>
  );
}

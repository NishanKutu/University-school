import { Routes, Route } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Home from "@/pages/Home";
import Events from "@/pages/Events";
import Contact from "@/pages/Contact";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/events" element={<Events />} />
      {/* Public School Website Routes (with Navbar) */}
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

      {/* Future Admin Dashboard Routes (Separate layout without public Navbar) */}
      {/* <Route path="/admin" element={<AdminLayout />}> ... </Route> */}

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

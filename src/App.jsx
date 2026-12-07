import { BrowserRouter } from "react-router-dom";
import AppRoutes from "@/routes/AppRoutes";
import { ThemeProvider } from "./context/ThemeProvider";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="school-universe-theme">
      <BrowserRouter>
      <ScrollToTop/>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-next";
import AppRoutes from "./routes/AppRoutes";
import GoogleAnalytics from "./components/GoogleAnalytics/GoogleAnalytics";
import "./index.scss";

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <GoogleAnalytics />
        <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;

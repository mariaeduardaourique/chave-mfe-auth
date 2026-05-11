import React from "react";
import ReactDOM from "react-dom/client";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";

import { theme } from "./theme/theme";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  const [isRegistering, setIsRegistering] =
    React.useState<boolean>(false);

  if (isAuthenticated) {
    return <HomePage />;
  }

  if (isRegistering) {
    return (
      <RegisterPage
        onBackToLogin={() => setIsRegistering(false)}
      />
    );
  }

  return (
    <LoginPage onRegister={() => setIsRegistering(true)} />
  );
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);
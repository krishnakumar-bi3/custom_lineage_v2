// main.tsx (Updated)
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import ProtectedRoute from './ProtectedRoute';
import Login from './Login';
import Home from './Home';
import App from './App';
import './index.css';

// Wrapper component to handle authentication-based routing
const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/custom_lineage_beta/login" element={<Login />} />
      <Route
        path="/custom_lineage_beta/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/custom_lineage_beta/app"
        element={
          <ProtectedRoute>
            <App />
          </ProtectedRoute>
        }
      />
      <Route 
        path="/custom_lineage_beta/*" 
        element={
          <Navigate 
            to={isAuthenticated ? "/custom_lineage_beta/home" : "/custom_lineage_beta/login"} 
            replace 
          />
        } 
      />
      <Route 
        path="*" 
        element={
          <Navigate 
            to={isAuthenticated ? "/custom_lineage_beta/home" : "/custom_lineage_beta/login"} 
            replace 
          />
        } 
      />
    </Routes>
  );
};

const rootElement = document.getElementById('root');

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);

  root.render(
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
} else {
  console.error("Root element not found");
}
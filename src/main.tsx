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
      <Route path="/custom_lineage_v2/login" element={<Login />} />
      <Route
        path="/custom_lineage_v2/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/custom_lineage_v2/app"
        element={
          <ProtectedRoute>
            <App />
          </ProtectedRoute>
        }
      />
      <Route 
        path="/custom_lineage_v2/*" 
        element={
          <Navigate 
            to={isAuthenticated ? "/custom_lineage_v2/home" : "/custom_lineage_v2/login"} 
            replace 
          />
        } 
      />
      <Route 
        path="*" 
        element={
          <Navigate 
            to={isAuthenticated ? "/custom_lineage_v2/home" : "/custom_lineage_v2/login"} 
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
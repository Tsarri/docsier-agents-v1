import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Calendar, FileText, Brain, Home, User, LogOut } from 'lucide-react';
import SecretariaPage from './pages/SecretariaPage';
import ArchivistaPage from './pages/ArchivistaPage';
import SmartContextPage from './pages/SmartContextPage';
import SettingsPage from './pages/SettingsPage';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from 'sonner';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';

function HomePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#88304e' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Docsier AI Agents</h1>
          <p className="text-xl text-gray-200 mb-2">
            Sistema integrado de agentes inteligentes para gestión legal
          </p>
          {user && (
            <p className="text-lg text-pink-200 font-semibold">
              Bienvenido, {user.name}!
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Fechas Criticas */}
          <Link
            to="/secretaria"
            className="rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow border-2 border-transparent hover:border-white"
            style={{ backgroundColor: '#f7374f' }}
          >
            <Calendar className="w-16 h-16 text-white mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Fechas Criticas</h2>
            <p className="text-gray-100">
              Extracción inteligente de plazos y fechas críticas con clasificación de riesgo
            </p>
          </Link>

          {/* Documentacion Pendiente */}
          <Link
            to="/archivista"
            className="rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow border-2 border-transparent hover:border-white"
            style={{ backgroundColor: '#f7374f' }}
          >
            <FileText className="w-16 h-16 text-white mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Documentacion Pendiente</h2>
            <p className="text-gray-100">
              Clasificación automática de documentos con extracción de entidades clave
            </p>
          </Link>

          {/* Indice de Referencia */}
          <Link
            to="/smartcontext"
            className="rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow border-2 border-transparent hover:border-white"
            style={{ backgroundColor: '#f7374f' }}
          >
            <Brain className="w-16 h-16 text-white mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Indice de Referencia</h2>
            <p className="text-gray-100">
              Análisis estratégico inteligente con recomendaciones accionables
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}

function Navigation() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav className="shadow-md" style={{ backgroundColor: '#522546' }}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white">
            <Home className="w-6 h-6" />
            Docsier AI
          </Link>
          <div className="flex gap-4 items-center">
            <Link
              to="/secretaria"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-white hover:opacity-80 transition-opacity"
              style={{ backgroundColor: '#2c3e2c' }}
            >
              <Calendar className="w-5 h-5" />
              Fechas Criticas
            </Link>
            <Link
              to="/archivista"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-white hover:opacity-80 transition-opacity"
              style={{ backgroundColor: '#2c3e2c' }}
            >
              <FileText className="w-5 h-5" />
              Documentacion Pendiente
            </Link>
            <Link
              to="/smartcontext"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-white hover:opacity-80 transition-opacity"
              style={{ backgroundColor: '#2c3e2c' }}
            >
              <Brain className="w-5 h-5" />
              Indice de Referencia
            </Link>
            <Link
              to="/settings"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-white hover:opacity-80 transition-opacity"
              style={{ backgroundColor: '#2c3e2c' }}
            >
              <User className="w-5 h-5" />
              Clientes
            </Link>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Salir
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen">
          <Navigation />

          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <HomePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/secretaria"
              element={
                <ProtectedRoute>
                  <SecretariaPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/archivista"
              element={
                <ProtectedRoute>
                  <ArchivistaPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/smartcontext"
              element={
                <ProtectedRoute>
                  <SmartContextPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />
          </Routes>

          <Toaster />
          <Sonner />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
import { Route, Routes, Navigate } from 'react-router-dom';
import GeneratorPage from './routes/GeneratorPage';
import DashboardPage from './routes/DashboardPage';
import DetailPage from './routes/DetailPage';
import Layout from './components/Layout';

// Main SPA router for Extensio.ai. Provides page-level routes for generation, dashboard, and the extension detail view.
function App() {
  return (
    <div className="min-h-screen bg-surface text-white">
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/generate" replace />} />
          <Route path="/generate" element={<GeneratorPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/extensions/:id" element={<DetailPage />} />
        </Routes>
      </Layout>
    </div>
  );
}

export default App;

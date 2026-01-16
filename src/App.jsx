
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import Academy from './pages/Academy';
import PromptLibrary from './pages/PromptLibrary';
import Governance from './pages/Governance';
import Process from './pages/Process';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="academy" element={<Academy />} />
          <Route path="prompts" element={<PromptLibrary />} />
          <Route path="governance" element={<Governance />} />
          <Route path="process" element={<Process />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

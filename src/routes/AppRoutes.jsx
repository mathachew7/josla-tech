import { Navigate, Route, Routes } from 'react-router-dom';
import App from '../layout/App';
import ContactPage from '../pages/ContactPage';
import Home from '../pages/Home';
import ModelsPage from '../pages/Models';
import PrivacyPage from '../pages/Privacy';
import ProcessPage from '../pages/Process';
import SecurityPage from '../pages/Security';
import Services from '../pages/Services';
import TermsPage from '../pages/Terms';
import WorkPage from '../pages/Work';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="process" element={<ProcessPage />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="models" element={<ModelsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="security" element={<SecurityPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

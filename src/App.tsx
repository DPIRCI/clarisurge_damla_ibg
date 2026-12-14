import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import {LanguageProvider} from './context/LanguageContext';
import {SiteLayout} from './components/layout/SiteLayout';
import {HomePage} from './pages/HomePage';
import {ResearchPage} from './pages/ResearchPage';
import {PublicationsPage} from './pages/PublicationsPage';
import {PeoplePage} from './pages/PeoplePage';
import {ProjectsPage} from './pages/ProjectsPage';
import {ClariSurgePage} from './pages/ClariSurgePage';
import {NewsPage} from './pages/NewsPage';
import {ContactPage} from './pages/ContactPage';
import {AdminPage} from './pages/AdminPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <SiteLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/publications" element={<PublicationsPage />} />
            <Route path="/people" element={<PeoplePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/clarisurge" element={<ClariSurgePage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SiteLayout>
      </BrowserRouter>
    </LanguageProvider>
  );
}

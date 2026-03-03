import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n';

import Layout from './components/Layout';
import Home from './pages/Home';
import Ideas from './pages/Ideas';
import SubmitIdea from './pages/SubmitIdea';
import AuthCallback from './pages/AuthCallback';

function App() {
  const { i18n } = useTranslation();

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ideas" element={<Ideas />} />
          <Route path="/submit" element={<SubmitIdea />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;

import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Categories } from './pages/Categories';
import { SubmitInternship } from './pages/SubmitInternship';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { InternshipDetail } from './pages/InternshipDetail';
import { Notifications } from './pages/Notifications';
import { NotificationProvider } from './context/NotificationContext';

function App() {
  return (
    <NotificationProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/submit" element={<SubmitInternship />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/internship/:id" element={<InternshipDetail />} />
          </Routes>
        </Layout>
      </Router>
    </NotificationProvider>
  );
}

export default App;
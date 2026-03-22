import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Internship from './pages/Internship';
import Register from './pages/Register';

import About from './pages/About';
import SuccessStories from './pages/SuccessStories';
import PartnersClients from './pages/PartnersClients';

// Placeholder components for routes we haven't built yet
const PlaceholderPage = ({ title }) => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
    <h1 className="text-4xl font-bold text-[#002244] mb-4">{title}</h1>
    <p className="text-[#4F5468] text-xl">Coming Soon</p>
  </div>
);

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/internship" element={<Internship />} />
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/partners" element={<PartnersClients />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

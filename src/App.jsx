import {useEffect, useState} from 'react';
import {Routes, Route} from 'react-router-dom';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SideRails from './components/SideRails';
import Home from './pages/Home';
import Admin from './pages/Admin';

const LOADING_TIME = 2800; // startup animation ka time (milliseconds)

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), LOADING_TIME);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <SideRails />
    </>
  );
}
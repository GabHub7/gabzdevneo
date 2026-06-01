import { useState } from 'react';
import { ViewContext, type View } from './context/ViewContext';
import Header from './sections/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Portfolio from './sections/Portfolio';
import Testimonials from './sections/Testimonials';
import Footer from './sections/Footer';
import Login from './views/Login';
import Dashboard from './views/Dashboard';

export default function App() {
  const [view, setView] = useState<View>('portfolio');

  return (
    <ViewContext.Provider value={{ view, setView }}>
      {view === 'portfolio' && (
        <>
          <Header />
          <main>
            <Hero />
            <About />
            <Services />
            <Portfolio />
            <Testimonials />
          </main>
          <Footer />
        </>
      )}
      {view === 'login' && <Login />}
      {view === 'dashboard' && <Dashboard />}
    </ViewContext.Provider>
  );
}

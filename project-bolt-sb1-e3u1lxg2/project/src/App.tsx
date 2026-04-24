import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ProductCatalog from './components/ProductCatalog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import { User } from './types';

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  return (
    <div className="min-h-screen font-sans antialiased">
      <Header
        user={user}
        onLoginClick={() => setLoginOpen(true)}
        onLogout={() => setUser(null)}
      />
      <main>
        <Hero />
        <ProductCatalog />
        <About />
        <Contact />
      </main>
      <Footer />
      {loginOpen && (
        <LoginModal
          onClose={() => setLoginOpen(false)}
          onLogin={(u) => setUser(u)}
        />
      )}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Moon, Sun, BookOpen } from 'lucide-react';
import Home from './pages/Home';
import GenreView from './pages/GenreView';
import DocumentView from './pages/DocumentView';

function App() {
  // Default to light mode
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <Router>
      <div className="container">
        <header className="header animate-fade-in">
          <Link to="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BookOpen size={28} /> Priyanshu's Research
          </Link>
          <nav style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Link to="/" className="btn btn-outline" style={{ border: 'none' }}>Home</Link>
            <button onClick={toggleTheme} className="btn btn-outline" style={{ padding: '8px', borderRadius: '50%' }} aria-label="Toggle Theme">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/genre/:genreId" element={<GenreView />} />
            <Route path="/document/:docId" element={<DocumentView />} />
          </Routes>
        </main>
        
        <footer style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-secondary)', borderTop: '2px solid var(--surface-border)', marginTop: '80px' }}>
          <p style={{ fontWeight: '600' }}>© {new Date().getFullYear()} Priyanshu Saha.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;

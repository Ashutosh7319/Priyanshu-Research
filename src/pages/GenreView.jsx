import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import data from '../data.json';
import { ArrowLeft, FileText, Calendar, Eye } from 'lucide-react';

export default function GenreView() {
  const { genreId } = useParams();
  const navigate = useNavigate();
  
  const genre = data.genres.find(g => g.id === genreId);
  const researches = data.researches.filter(r => r.genreId === genreId);

  if (!genre) {
    return (
      <div className="flex-center" style={{ height: '50vh', flexDirection: 'column', gap: '20px' }}>
        <h2>Genre not found</h2>
        <button className="btn btn-outline" onClick={() => navigate('/')}>Return Home</button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '40px' }}>
        <button className="btn btn-outline" onClick={() => navigate(-1)} style={{ marginBottom: '24px', border: 'none', paddingLeft: 0, fontWeight: '700' }}>
          <ArrowLeft size={18} /> BACK
        </button>
        <h1 className="text-4xl" style={{ marginBottom: '16px' }}>{genre.name} Research</h1>
        <p className="text-xl text-secondary">{genre.description}</p>
      </div>

      {researches.length === 0 ? (
        <div className="glass-panel flex-center" style={{ padding: '60px', flexDirection: 'column', gap: '16px' }}>
          <FileText size={48} className="text-secondary" />
          <h3 className="text-2xl text-secondary">No researches published yet in this topic.</h3>
        </div>
      ) : (
        <div className="grid-cols-2">
          {researches.map(research => (
            <div key={research.id} className="glass-panel" style={{ padding: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              {research.image && (
                <img src={research.image} alt={research.title} className="card-image" />
              )}
              <div style={{ padding: '24px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.9rem', fontWeight: '600' }}>
                  <Calendar size={16} /> {research.date}
                </div>
                <h3 className="text-2xl" style={{ marginBottom: '16px' }}>{research.title}</h3>
                <p className="text-secondary" style={{ marginBottom: '24px', flexGrow: 1 }}>{research.description}</p>
                
                <Link to={`/document/${research.id}`} className="btn btn-primary" style={{ width: '100%' }}>
                  <Eye size={18} /> Read Topic
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import data from '../data.json';
import { ArrowRight, Eye, Zap } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const latestResearch = data.researches.find(r => r.id === data.latestResearchId);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="section" style={{ display: 'flex', flexDirection: 'column', gap: '40px', alignItems: 'center', textAlign: 'center', paddingTop: '20px' }}>
        <div style={{ position: 'relative' }}>
          <img 
            src={data.bio.image} 
            alt={data.bio.name} 
            style={{ width: '180px', height: '180px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--text-primary)' }}
          />
        </div>
        
        <div style={{ maxWidth: '800px' }}>
          <h1 className="text-5xl" style={{ marginBottom: '24px' }}>
            Hi, I'm {data.bio.name}
          </h1>
          <p className="text-xl text-secondary" style={{ lineHeight: '1.8' }}>
            {data.bio.description}
          </p>
        </div>
      </section>

      {/* Latest Research */}
      {latestResearch && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <h2 className="text-3xl">Latest Research</h2>
          </div>
          
          <div className="glass-panel latest-card" style={{ padding: '0', overflow: 'hidden', position: 'relative', border: '2px solid #ef4444' }}>
            <div style={{ position: 'absolute', top: '16px', right: '16px', background: 'linear-gradient(135deg, #ef4444, #f97316)', color: '#ffffff', padding: '6px 16px', borderRadius: '24px', fontSize: '0.85rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', boxShadow: '0 4px 12px rgba(239, 68, 68, 0.4)', zIndex: 10 }}>
              🔥 NEW!
            </div>
            
            <div className="latest-card-content">
              {latestResearch.image && (
                <div className="latest-card-image">
                  <img src={latestResearch.image} alt={latestResearch.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}

              <div className="latest-card-text">
                <span style={{ color: 'var(--text-primary)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem' }}>
                  {data.genres.find(g => g.id === latestResearch.genreId)?.name}
                </span>
                <h3 className="text-3xl">{latestResearch.title}</h3>
                <p className="text-secondary text-lg">{latestResearch.description}</p>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginTop: '16px' }}>
                  <Link to={`/document/${latestResearch.id}`} className="btn btn-primary">
                    <Eye size={18} /> Read Document
                  </Link>
                  <span className="text-secondary text-sm" style={{ fontWeight: '600' }}>{latestResearch.date}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Genres Section */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
          <h2 className="text-3xl">My Researches</h2>
        </div>
        
        <div className="grid-cols-3">
          {data.genres.map(genre => {
            const count = data.researches.filter(r => r.genreId === genre.id).length;
            
            return (
              <div key={genre.id} className="glass-panel genre-card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }} onClick={() => navigate(`/genre/${genre.id}`)}>
                <div className="genre-image-wrapper">
                  <img src={genre.image} alt={genre.name} />
                </div>
                
                <div style={{ padding: '0 24px 24px 24px', width: '100%', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h3 className="text-2xl" style={{ marginBottom: '12px' }}>{genre.name}</h3>
                  <p className="text-secondary text-sm" style={{ flexGrow: 1 }}>{genre.description}</p>
                  
                  <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', paddingTop: '16px', borderTop: '2px solid var(--surface-border)' }}>
                    <span className="text-sm" style={{ fontWeight: '700' }}>{count} Article{count !== 1 ? 's' : ''}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '700', fontSize: '0.9rem' }}>
                      Explore <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

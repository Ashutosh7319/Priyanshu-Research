import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import data from '../data.json';
import { ArrowLeft, Download, Calendar } from 'lucide-react';

export default function DocumentView() {
  const { docId } = useParams();
  const navigate = useNavigate();

  const research = data.researches.find(r => r.id === docId);

  if (!research) {
    return (
      <div className="flex-center" style={{ height: '50vh', flexDirection: 'column', gap: '20px' }}>
        <h2>Document not found</h2>
        <button className="btn btn-outline" onClick={() => navigate('/')}>Return Home</button>
      </div>
    );
  }

  const genre = data.genres.find(g => g.id === research.genreId);

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '32px' }}>
        <button className="btn btn-outline" onClick={() => navigate(-1)} style={{ marginBottom: '24px', border: 'none', paddingLeft: 0, fontWeight: '700' }}>
          <ArrowLeft size={18} /> BACK
        </button>

        {research.image && (
          <div style={{ width: '100%', height: '180px', overflow: 'hidden', marginBottom: '32px', border: '2px solid var(--surface-border)', backgroundColor: 'var(--surface-color)', borderRadius: '12px' }}>
            <img src={research.image} alt={research.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <span style={{ color: 'var(--text-primary)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem' }}>
                {genre?.name}
              </span>
              <span className="text-secondary text-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '600' }}>
                <Calendar size={14} /> {research.date}
              </span>
            </div>

            <h1 className="text-4xl" style={{ marginBottom: '16px' }}>{research.title}</h1>
            <p className="text-xl text-secondary" style={{ maxWidth: '800px' }}>{research.description}</p>
          </div>

          <a href={research.pdfUrl} download target="_blank" rel="noreferrer" className="btn btn-primary" style={{ flexShrink: 0 }}>
            <Download size={18} /> Download PDF
          </a>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '8px', overflow: 'hidden', background: '#ffffff', borderColor: 'var(--surface-border)' }}>
        <iframe
          src={`${research.pdfUrl}#toolbar=0`}
          title={research.title}
          className="pdf-container"
          style={{ backgroundColor: '#ffffff' }}
        />
      </div>
    </div>
  );
}

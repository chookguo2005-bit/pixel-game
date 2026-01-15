import React from 'react';
import PixelCard from '../components/PixelCard';
import Button from '../components/Button';
import Avatar from '../components/Avatar';

const Game = ({ question, currentRawIndex, totalQuestions, onAnswer }) => {
  // Use question.id as seed for the "Boss" Avatar
  const bossSeed = question ? `boss-${question.id}` : 'boss';

  if (!question) return <div>Loading Question...</div>;

  return (
    <div className="page-game" style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* HUD */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div className="pixel-badge" style={{ background: '#000', color: '#fff', padding: '5px 10px' }}>
          STAGE {currentRawIndex + 1}/{totalQuestions}
        </div>
        <div className="pixel-badge" style={{ background: '#000', color: '#fff', padding: '5px 10px' }}>
          ID: {question.id}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexDirection: 'column', alignItems: 'center' }}>
        <PixelCard className="boss-container" style={{ width: '100%', textAlign: 'center' }}>
          <div style={{ marginBottom: '1rem' }}>
            <Avatar seed={bossSeed} size={120} />
          </div>
          <h3 style={{ lineHeight: '1.6', fontSize: '1.2rem' }}>{question.question}</h3>
        </PixelCard>

        <div className="options-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem',
          width: '100%'
        }}>
          {question.options.map((opt, idx) => (
            <Button
              key={idx}
              onClick={() => onAnswer(['A', 'B', 'C', 'D'][idx])}
              variant="secondary"
              style={{ minHeight: '80px' }}
            >
              {['A', 'B', 'C', 'D'][idx]}. {opt}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Game;

import React from 'react';
import PixelCard from '../components/PixelCard';
import Button from '../components/Button';
import Avatar from '../components/Avatar';

const Result = ({ score, total, passThreshold, playerId, onRestart }) => {
    const passed = score >= passThreshold;

    return (
        <div className="page-result" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <PixelCard title={passed ? "MISSION COMPLETED" : "GAME OVER"}>
                <div style={{ margin: '2rem 0' }}>
                    <Avatar seed={passed ? `winner-${playerId}` : `loser-${playerId}`} size={150} />
                </div>

                <div style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>
                    <p>SCORE: {score} / {total}</p>
                    <p style={{
                        color: passed ? 'var(--pixel-accent)' : 'var(--pixel-danger)',
                        marginTop: '1rem'
                    }}>
                        {passed ? "YOU PASSED!" : "TRY AGAIN!"}
                    </p>
                </div>

                <Button onClick={onRestart} style={{ width: '100%' }}>
                    {passed ? "PLAY AGAIN" : "INSERT COIN (RETRY)"}
                </Button>
            </PixelCard>
        </div>
    );
};

export default Result;

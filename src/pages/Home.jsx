import React, { useState } from 'react';
import PixelCard from '../components/PixelCard';
import Button from '../components/Button';
import Avatar from '../components/Avatar';

const Home = ({ onStart, loading, error }) => {
    const [id, setId] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (id.trim()) {
            onStart(id);
        }
    };

    return (
        <div className="page-home" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <PixelCard title="WELCOME PLAYER">
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <p>ENTER YOUR ID TO START</p>
                    <div style={{ marginBottom: '1rem' }}>
                        {id ? <Avatar seed={id} size={80} /> : <div style={{ width: 80, height: 80, display: 'inline-block', backgroundColor: '#333' }}></div>}
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <input
                            type="text"
                            placeholder="PLAYER ID"
                            value={id}
                            onChange={(e) => setId(e.target.value)}
                            className="pixel-input"
                            style={{
                                width: '100%',
                                padding: '10px',
                                fontFamily: 'var(--font-pixel)',
                                fontSize: '1.2rem',
                                border: '4px solid #000',
                                outline: 'none'
                            }}
                            disabled={loading}
                            autoFocus
                        />
                    </div>

                    {error && <p style={{ color: 'var(--pixel-danger)', textAlign: 'center' }}>{error}</p>}

                    <Button
                        className="w-full"
                        style={{ width: '100%' }}
                        disabled={!id.trim() || loading}
                    >
                        {loading ? 'LOADING...' : 'INSERT COIN (START)'}
                    </Button>
                </form>
            </PixelCard>
        </div>
    );
};

export default Home;

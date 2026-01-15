import React, { useMemo } from 'react';

const Avatar = ({ seed, size = 100 }) => {
    // Use 'pixel-art' style from DiceBear
    const avatarUrl = useMemo(() => {
        return `https://api.dicebear.com/9.x/pixel-art/svg?seed=${encodeURIComponent(seed)}`;
    }, [seed]);

    return (
        <div style={{
            display: 'inline-block',
            border: '4px solid var(--pixel-text)',
            backgroundColor: '#fff',
            padding: '4px',
            lineHeight: 0
        }}>
            <img
                src={avatarUrl}
                alt={`Avatar ${seed}`}
                width={size}
                height={size}
                style={{ display: 'block' }}
            />
        </div>
    );
};

export default Avatar;

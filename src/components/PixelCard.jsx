import React from 'react';

const PixelCard = ({ children, title, className = '' }) => {
    return (
        <div className={`pixel-box ${className}`}>
            {title && <h2 className="pixel-card-title" style={{ marginTop: 0, borderBottom: '2px solid #333', paddingBottom: '0.5rem' }}>{title}</h2>}
            {children}
        </div>
    );
};

export default PixelCard;

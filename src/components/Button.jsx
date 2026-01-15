import React from 'react';

const Button = ({ children, onClick, variant = 'primary', disabled = false, className = '' }) => {
    const getBackgroundColor = () => {
        switch (variant) {
            case 'secondary': return 'var(--pixel-secondary)';
            case 'accent': return 'var(--pixel-accent)';
            case 'danger': return 'var(--pixel-danger)';
            default: return 'var(--pixel-primary)';
        }
    };

    return (
        <button
            className={`pixel-btn ${className}`}
            onClick={onClick}
            disabled={disabled}
            style={{ backgroundColor: disabled ? '#868e96' : getBackgroundColor() }}
        >
            {children}
        </button>
    );
};

export default Button;

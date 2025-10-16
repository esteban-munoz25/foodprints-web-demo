import React from 'react';

const heroStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    padding: '3rem 1rem',
    textAlign: 'center',
};

const titleStyle = {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#2d3a4a',
};

const subtitleStyle = {
    fontSize: '1.25rem',
    color: '#4a5a6a',
    maxWidth: '600px',
};

export default function WhereFoodBelongsHero() {
    return (
        <section style={heroStyle}>
            <h1 style={titleStyle}>Where Food Belongs</h1>
            <p style={subtitleStyle}>
                Food belongs on plates, not in landfills. Discover how we can work together to reduce food waste, support communities, and create a more sustainable future for everyone.
            </p>
        </section>
    );
}
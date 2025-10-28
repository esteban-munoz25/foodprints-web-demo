import React from 'react';
import carmenHero from './assets/carmen_hero.jpg';

const heroStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: `url(${carmenHero}) center/cover no-repeat`,
    padding: '3rem 1rem',
    textAlign: 'center',
};

const titleStyle = {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: 'white',
};

const subtitleStyle = {
    fontSize: '1.25rem',
    color: 'white',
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
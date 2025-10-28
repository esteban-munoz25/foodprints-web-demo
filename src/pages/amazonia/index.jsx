import React from "react";

const heroStyle = {
    minHeight: "100vh",
    background: "linear-gradient(rgba(34, 49, 63, 0.5), rgba(34, 49, 63, 0.5)), url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80') center/cover no-repeat",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "3rem 1rem"
};

const titleStyle = {
    fontSize: "3rem",
    fontWeight: "bold",
    marginBottom: "1rem",
    textShadow: "2px 2px 8px rgba(0,0,0,0.5)"
};

const subtitleStyle = {
    fontSize: "1.5rem",
    maxWidth: "700px",
    textShadow: "1px 1px 6px rgba(0,0,0,0.4)"
};

export default function AmazoniaHero() {
    return (
        <section style={heroStyle}>
            <h1 style={titleStyle}>Amazonia: The Lungs of the Earth</h1>
            <p style={subtitleStyle}>
                Discover the beauty and importance of the Amazon rainforest. Home to unparalleled biodiversity and vital for our planet's climate, Amazonia is a treasure worth protecting for future generations.
            </p>
        </section>
    );
}
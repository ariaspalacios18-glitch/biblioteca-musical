import React from "react";
import './styles.css';

const Header = ({
    title = 'Mi Biblioteca Musical', subtitle = 'Tu colección de canciones favoritas en un solo lugar'
}) => {
    return (
        <header className="app-header">
            <h1> {title}</h1>
            <p>{subtitle}</p>
        </header>
    );
};
export default Header;
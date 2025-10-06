import React from 'react';
function Header() {
    return (
        <header className="header">
            <h1>Event Landing Page</h1>
            <nav>
                <ul>
                    <li><a href="#about">About</a></li>
                    <li><a href="#speakers">Speakers</a></li>
                    <li><a href="#schedule">Schedule</a></li>
                    <li><a href="#register">Register</a></li>
                </ul>
            </nav>
        </header>
    );
}
export default Header;
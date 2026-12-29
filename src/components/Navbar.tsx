import { useEffect, useState } from 'react';
import { github } from '../data/links';
import Arrow from './Arrow';

const navigationLinks = [
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    function closeMenu() {
        setIsMenuOpen(false);
    }

    function toggleMenu() {
        setIsMenuOpen(!isMenuOpen);
    }

    // Close the mobile navigation when Escape is pressed.
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                closeMenu();
            }
        }

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <header className="header">
            <div className="container nav-inner">
                <a href="#" className="wordmark" aria-label="Nathan Jayamanne, home">
                    <span className="monogram">
                        NJ<span>.</span>
                    </span>
                    <span className="brand-name">Nathan Jayamanne</span>
                </a>

                <button
                    type="button"
                    className="mobile-menu"
                    aria-expanded={isMenuOpen}
                    aria-controls="nav-links"
                    onClick={toggleMenu}
                >
                    {isMenuOpen ? 'Close' : 'Menu'}{' '}
                    <span aria-hidden="true">{isMenuOpen ? '×' : '☰'}</span>
                </button>

                <nav
                    id="nav-links"
                    className={isMenuOpen ? 'nav-links open' : 'nav-links'}
                    aria-label="Primary navigation"
                >
                    {navigationLinks.map((link) => (
                        <a key={link.id} href={'#' + link.id} onClick={closeMenu}>
                            {link.label}
                        </a>
                    ))}
                </nav>

                <a className="nav-github" href={github} target="_blank" rel="noreferrer">
                    GitHub <Arrow />
                </a>
            </div>
        </header>
    );
}

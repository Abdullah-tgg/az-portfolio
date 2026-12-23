import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { FaChevronDown } from 'react-icons/fa6';
import Button from '../ui/Button';
import nexmaxMark from '../../assets/images/brand/nexmax-mark.png?h=64&format=webp';

const DESIGN_LINKS = [
    { to: '/ebooks-designing', label: 'Ebooks & Lead Magnets' },
    { to: '/kdp-designs', label: 'KDP Book Covers' },
];

const MENU_LINKS = [
    { to: '/#work', label: 'Work' },
    { to: '/#studio', label: 'Studio' },
    ...DESIGN_LINKS,
    { to: '/mobile-apps', label: 'Mobile Apps' },
    { to: '/blogs', label: 'Blog' },
    { to: '/#contact', label: 'Contact' },
];

const Header = () => {
    const { pathname, hash } = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [designOpen, setDesignOpen] = useState(false);
    const lastY = useRef(0);
    const designPointer = useRef('');

    // Solid background once scrolled; hide while scrolling down, show on the way up.
    const lenis = useLenis(({ scroll }) => {
        setScrolled(scroll > 24);
        setHidden(scroll > 240 && scroll > lastY.current);
        lastY.current = scroll;
    });

    // Close menus on navigation (state adjusted during render, as React recommends).
    const navKey = `${pathname}${hash}`;
    const [lastNavKey, setLastNavKey] = useState(navKey);
    if (navKey !== lastNavKey) {
        setLastNavKey(navKey);
        setMenuOpen(false);
        setDesignOpen(false);
    }

    // Freeze page scroll under the full-screen mobile menu.
    useEffect(() => {
        if (!menuOpen) return;
        lenis?.stop();
        const onKey = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => {
            lenis?.start();
            window.removeEventListener('keydown', onKey);
        };
    }, [menuOpen, lenis]);

    const headerClass = [
        'site-header',
        scrolled && 'is-scrolled',
        hidden && !menuOpen && 'is-hidden',
        menuOpen && 'is-menu-open',
    ].filter(Boolean).join(' ');

    return (
        <header className={headerClass}>
            <div className="container site-header__inner">
                <Link to="/" className="brand" aria-label="Nexmax, home">
                    <img src={nexmaxMark} alt="" width="34" height="32" />
                    <span>Nexmax</span>
                </Link>

                <nav className="nav" aria-label="Main">
                    <NavLink to="/#work" className="nav__link">Work</NavLink>
                    <NavLink to="/#studio" className="nav__link">Studio</NavLink>
                    <div
                        className="nav__dropdown"
                        onPointerEnter={() => setDesignOpen(true)}
                        onPointerLeave={() => setDesignOpen(false)}
                    >
                        <button
                            type="button"
                            className="nav__link"
                            aria-expanded={designOpen}
                            aria-controls="design-menu"
                            onPointerDown={(event) => { designPointer.current = event.pointerType; }}
                            onClick={() => {
                                // A mouse already opened it on hover, so a click shouldn't
                                // close it; keyboard and touch toggle.
                                if (designPointer.current === 'mouse') setDesignOpen(true);
                                else setDesignOpen((open) => !open);
                                designPointer.current = '';
                            }}
                        >
                            Design <FaChevronDown aria-hidden="true" className="nav__chevron" />
                        </button>
                        {/* Always rendered; CSS animates it in and out (no animation library in the first bundle). */}
                        <ul id="design-menu" className={`nav__menu ${designOpen ? 'is-open' : ''}`} inert={!designOpen}>
                            {DESIGN_LINKS.map((link) => (
                                <li key={link.to}>
                                    <NavLink to={link.to} className="nav__menu-link">{link.label}</NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <NavLink to="/mobile-apps" className="nav__link">Apps</NavLink>
                    <NavLink to="/blogs" className="nav__link">Blog</NavLink>
                </nav>

                <Button to="/#contact" className="site-header__cta" arrow={false}>Start a project</Button>

                <button
                    type="button"
                    className={`burger ${menuOpen ? 'is-open' : ''}`}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span /><span />
                </button>
            </div>

            {/* Always rendered and `inert` while closed; CSS wipes it open and staggers the links. */}
            <nav
                id="mobile-menu"
                className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
                aria-label="Main"
                inert={!menuOpen}
            >
                <ul>
                    {MENU_LINKS.map((link, i) => (
                        <li key={link.to} style={{ '--i': i }}>
                            <Link to={link.to} className="mobile-menu__link">{link.label}</Link>
                        </li>
                    ))}
                </ul>
                <p className="mobile-menu__foot">Islamabad, Pakistan · Design &amp; Mobile Development</p>
            </nav>
        </header>
    );
};

export default Header;

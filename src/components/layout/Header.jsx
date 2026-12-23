import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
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
                            onClick={() => setDesignOpen((open) => !open)}
                        >
                            Design <FaChevronDown aria-hidden="true" className="nav__chevron" />
                        </button>
                        <AnimatePresence>
                            {designOpen && (
                                <motion.ul
                                    id="design-menu"
                                    className="nav__menu"
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {DESIGN_LINKS.map((link) => (
                                        <li key={link.to}>
                                            <NavLink to={link.to} className="nav__menu-link">{link.label}</NavLink>
                                        </li>
                                    ))}
                                </motion.ul>
                            )}
                        </AnimatePresence>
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

            <AnimatePresence>
                {menuOpen && (
                    <motion.nav
                        id="mobile-menu"
                        className="mobile-menu"
                        aria-label="Main"
                        initial={{ clipPath: 'inset(0 0 100% 0)' }}
                        animate={{ clipPath: 'inset(0 0 0% 0)' }}
                        exit={{ clipPath: 'inset(0 0 100% 0)' }}
                        transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
                    >
                        <ul>
                            {MENU_LINKS.map((link, i) => (
                                <motion.li
                                    key={link.to}
                                    initial={{ y: 40, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <Link to={link.to} className="mobile-menu__link">{link.label}</Link>
                                </motion.li>
                            ))}
                        </ul>
                        <p className="mobile-menu__foot">Islamabad, Pakistan · Design &amp; Mobile Development</p>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;

import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import nexmaxLogo from '../assets/images/brand/nexmax-logo.png?w=600&format=webp';

const Header = () => {
    const location = useLocation();
    const path = location.pathname;

    // Navbar shrink function
    const navbarShrink = () => {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink');
        } else {
            navbarCollapsible.classList.add('navbar-shrink');
        }
    };

    // Shrink the navbar initially
    useEffect(() => {
        navbarShrink();
    }, []);

    // Shrink the navbar on scroll
    useEffect(() => {
        const handleScroll = () => {
            navbarShrink();
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Collapse responsive navbar when toggler is visible
    useEffect(() => {
        const navbarToggler = document.body.querySelector('.navbar-toggler');
        const responsiveNavItems = Array.from(
            document.querySelectorAll('#navbarResponsive .nav-link')
        );

        const handleResponsiveNavClick = () => {
            if (
                window.getComputedStyle(navbarToggler).display !== 'none' &&
                navbarToggler.classList.contains('show')
            ) {
                navbarToggler.click();
            }
        };

        responsiveNavItems.forEach((responsiveNavItem) => {
            responsiveNavItem.addEventListener('click', handleResponsiveNavClick);
        });

        return () => {
            responsiveNavItems.forEach((responsiveNavItem) => {
                responsiveNavItem.removeEventListener(
                    'click',
                    handleResponsiveNavClick
                );
            });
        };
    }, []);

    return (
        <header className="navbar navbar-expand-lg bg-secondary text-uppercase fixed-top" id="mainNav">
            <div className="container">
                <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
                    <img src={nexmaxLogo} alt="Nexmax" style={{ height: '82px' }} />
                    <span>Nexmax</span>
                </Link>
                <button className="navbar-toggler text-uppercase font-weight-bold bg-primary text-white rounded" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive" aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation">
                    Menu {" "}
                    <i className="fas fa-bars"></i>
                </button>
                <div className="collapse navbar-collapse" id="navbarResponsive">
                    <ul className="navbar-nav ms-auto">
                        {path && path === '/' && (
                            <>
                                <li className="nav-item mx-0 mx-lg-1"><a className="nav-link py-3 px-0 px-lg-3" href="#portfolio">Work</a></li>
                                <li className="nav-item mx-0 mx-lg-1"><a className="nav-link py-3 px-0 px-lg-3" href="#about">About</a></li>
                                <li className="nav-item mx-0 mx-lg-1"><a className="nav-link py-3 px-0 px-lg-3" href="#contact">Contact</a></li>
                            </>
                        )}
                        <li className="nav-item dropdown mx-0 mx-lg-1">
                            <a
                                className="nav-link dropdown-toggle py-3 px-0 px-lg-3"
                                href="#"
                                id="designDropdown"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                Design
                            </a>
                            <ul className="dropdown-menu" aria-labelledby="designDropdown">
                                <li><Link className="dropdown-item" to="/ebooks-designing">Ebooks &amp; Lead Magnets</Link></li>
                                <li><Link className="dropdown-item" to="/kdp-designs">KDP Book Covers</Link></li>
                            </ul>
                        </li>
                        <li className="nav-item mx-0 mx-lg-1">
                            <Link className="nav-link py-3 px-0 px-lg-3" to="/mobile-apps">Mobile Apps</Link>
                        </li>
                        <li className="nav-item mx-0 mx-lg-1"><Link className="nav-link py-3 px-0 px-lg-3" to="/blogs">Blogs</Link></li>
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Header;

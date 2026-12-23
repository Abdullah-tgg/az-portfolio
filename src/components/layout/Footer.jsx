import { Link } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { FaWhatsapp, FaLinkedinIn, FaGithub } from 'react-icons/fa6';
import RevealText from '../../motion/RevealText';
import Button from '../ui/Button';

const SOCIALS = [
    { href: 'https://wa.link/jczjvd', label: 'WhatsApp', Icon: FaWhatsapp },
    { href: 'https://www.linkedin.com/', label: 'LinkedIn', Icon: FaLinkedinIn },
    { href: 'https://github.com/', label: 'GitHub', Icon: FaGithub },
];

const Footer = () => {
    const lenis = useLenis();
    return (
    <footer className="site-footer">
        <div className="container">
            <div className="site-footer__cta">
                <RevealText as="h2" className="site-footer__headline">
                    Have a book or an app <span className="serif">in mind?</span>
                </RevealText>
                <Button to="/#contact">Let&apos;s talk</Button>
            </div>

            <div className="site-footer__grid">
                <div>
                    <p className="site-footer__label">Studio</p>
                    <p>A small studio shipping polished design and software — ebooks, book covers and mobile apps.</p>
                </div>
                <div>
                    <p className="site-footer__label">Location</p>
                    <p>Islamabad, Pakistan</p>
                </div>
                <div>
                    <p className="site-footer__label">Explore</p>
                    <ul className="site-footer__links">
                        <li><Link to="/ebooks-designing">Ebooks &amp; Lead Magnets</Link></li>
                        <li><Link to="/kdp-designs">KDP Book Covers</Link></li>
                        <li><Link to="/mobile-apps">Mobile Apps</Link></li>
                        <li><Link to="/DetailedAbout">About the studio</Link></li>
                        <li><Link to="/blogs">Blog</Link></li>
                    </ul>
                </div>
                <div>
                    <p className="site-footer__label">Around the web</p>
                    <ul className="socials">
                        {SOCIALS.map(({ href, label, Icon }) => (
                            <li key={label}>
                                <a href={href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={label}>
                                    <Icon aria-hidden="true" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="site-footer__bottom">
                <p>&copy; {new Date().getFullYear()} Nexmax · Design &amp; Mobile Development</p>
                <a href="#top" className="site-footer__top" onClick={(event) => {
                    event.preventDefault();
                    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
                    else window.scrollTo({ top: 0 });
                }}>Back to top ↑</a>
            </div>
        </div>
        <p className="site-footer__wordmark" aria-hidden="true">NEXMAX</p>
    </footer>
    );
};

export default Footer;

import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';
import useMagnetic from '../../motion/useMagnetic';

// Pill button. Internal paths render a router <Link>, everything else an <a>
// (or a <button> when there's no `to`). Magnetic on desktop pointers.
const Button = ({ to, href, variant = 'primary', arrow = true, magnetic = true, className = '', children, ...rest }) => {
    const ref = useRef(null);
    useMagnetic(ref, 0.3, magnetic);

    const classes = `btn btn--${variant} ${className}`.trim();
    const content = (
        <>
            <span className="btn__label">{children}</span>
            {arrow && <FaArrowRight className="btn__icon" aria-hidden="true" />}
        </>
    );

    if (to) {
        return <Link ref={ref} to={to} className={classes} {...rest}>{content}</Link>;
    }
    if (href) {
        const external = /^https?:/.test(href);
        return (
            <a ref={ref} href={href} className={classes}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
                {content}
            </a>
        );
    }
    return <button ref={ref} type="button" className={classes} {...rest}>{content}</button>;
};

export default Button;

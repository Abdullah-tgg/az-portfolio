import { FaWhatsapp } from 'react-icons/fa6';

const Whatsapp = () => (
    <a
        href="https://wa.link/jczjvd"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat with Nexmax on WhatsApp"
        data-cursor="Chat"
    >
        <FaWhatsapp aria-hidden="true" />
    </a>
);

export default Whatsapp;

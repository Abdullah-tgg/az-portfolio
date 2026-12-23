import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FaWhatsapp, FaCheck } from 'react-icons/fa6';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';

const EMAILJS = {
    serviceId: 'service_e3fn33z',
    templateId: 'template_9301kdv',
    publicKey: 'UbImSamVMKxAGqaY6',
};

// A paper plane that launches from the send button and flies off the page.
const PaperPlane = () => (
    <motion.svg
        className="paper-plane"
        viewBox="0 0 48 48"
        aria-hidden="true"
        initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 0.6 }}
        animate={{
            x: [0, 60, 260, 640],
            y: [0, -30, -160, -520],
            rotate: [0, -10, -22, -35],
            scale: [0.6, 1, 1, 0.7],
            opacity: [1, 1, 1, 0],
        }}
        transition={{ duration: 1.8, ease: [0.45, 0, 0.2, 1], times: [0, 0.2, 0.55, 1] }}
    >
        <path d="M4 22 44 4 34 44 24 30z" fill="var(--accent)" />
        <path d="M24 30 44 4 18 26z" fill="var(--accent-strong)" />
        <path d="M18 26v14l6-10" fill="#0a6fb0" />
    </motion.svg>
);

const SERVICES = ['Ebook or lead magnet', 'KDP book', 'Mobile app', 'Something else'];
const EMPTY = { name: '', email: '', service: SERVICES[0], message: '' };

const Contact = () => {
    const [form, setForm] = useState(EMPTY);
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error

    const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

    const send = async (event) => {
        event.preventDefault();
        setStatus('sending');
        try {
            // Loaded on first send: most visitors never submit the form.
            const { default: emailjs } = await import('@emailjs/browser');
            // The EmailJS template only knows these fields, so the chosen
            // service travels at the top of the message.
            await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, {
                to_name: 'abeeraaber049@gmail.com',
                from_name: form.name,
                from_email: form.email,
                reply_to: form.email,
                message: `Service: ${form.service}\n\n${form.message}`,
            }, EMAILJS.publicKey);
            setStatus('sent');
            setForm(EMPTY);
        } catch (error) {
            console.error('EmailJS send failed', error);
            setStatus('error');
        }
    };

    return (
        <section className="section contact" id="contact">
            <div className="container contact__inner">
                <div className="contact__intro">
                    <SectionHeading
                        index="07"
                        eyebrow="Contact"
                        title={<>Let&apos;s make something <span className="serif">worth opening.</span></>}
                        intro="Tell us about the book, the app or the idea. We usually reply within a day."
                    />
                    <a className="contact__whatsapp reveal" href="https://wa.link/jczjvd" target="_blank" rel="noopener noreferrer">
                        <FaWhatsapp aria-hidden="true" /> Prefer chat? Message us on WhatsApp
                    </a>
                </div>

                <form className="contact__form reveal" onSubmit={send}>
                    <fieldset className="chips">
                        <legend>What do you need?</legend>
                        {SERVICES.map((service) => (
                            <label key={service} className="chip">
                                <input type="radio" name="service" value={service} checked={form.service === service} onChange={update} />
                                <span>{service}</span>
                            </label>
                        ))}
                    </fieldset>

                    <div className="field">
                        <input id="name" name="name" type="text" autoComplete="name" placeholder=" " required value={form.name} onChange={update} />
                        <label htmlFor="name">Your name</label>
                    </div>
                    <div className="field">
                        <input id="email" name="email" type="email" autoComplete="email" placeholder=" " required value={form.email} onChange={update} />
                        <label htmlFor="email">Email address</label>
                    </div>
                    <div className="field">
                        <textarea id="message" name="message" rows="5" placeholder=" " required value={form.message} onChange={update} />
                        <label htmlFor="message">Tell us about the project</label>
                    </div>

                    <div className="contact__submit">
                        {status === 'sent' && <PaperPlane />}
                        <Button type="submit" disabled={status === 'sending'} magnetic={status !== 'sending'}>
                            {status === 'sending' ? 'Sending…' : 'Send message'}
                        </Button>
                        <AnimatePresence mode="wait">
                            {status === 'sent' && (
                                <motion.p key="sent" className="form-status form-status--ok" role="status"
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                                    <FaCheck aria-hidden="true" /> Message sent — we&apos;ll get back to you soon.
                                </motion.p>
                            )}
                            {status === 'error' && (
                                <motion.p key="error" className="form-status form-status--error" role="alert"
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                                    That didn&apos;t go through. Please try again, or message us on WhatsApp.
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Contact;

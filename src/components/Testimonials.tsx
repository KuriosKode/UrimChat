import { motion } from 'framer-motion';
import './Testimonials.css';

export default function Testimonials() {
    const testimonials = [
        {
            text: "Urim completely transformed how I manage my daily communications. It's not just a chat app; it's a productivity powerhouse.",
            author: "Sarah Jenkins",
            role: "CTO at NexusLayer"
        },
        {
            text: "The AI replies are frighteningly good. It catches nuances that other tools miss. I spend 50% less time in my inbox.",
            author: "David Chen",
            role: "Freelance Designer"
        },
        {
            text: "Finally, a messaging experience that respects my time. The privacy features are just the cherry on top.",
            author: "Elena Rodriguez",
            role: "Product Manager"
        }
    ];

    return (
        <section className="testimonials">
            <div className="testimonials-header">
                <h2 className="testimonials-title">Trusted by innovators.</h2>
                <p className="testimonials-subtitle">Join thousands who have upgraded their workflow.</p>
            </div>

            <div className="testimonials-grid">
                {testimonials.map((t, i) => (
                    <motion.div
                        className="testimonial-card"
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                        <p className="testimonial-text">"{t.text}"</p>
                        <div className="testimonial-author">
                            <div className="author-avatar">{t.author[0]}</div>
                            <div className="author-info">
                                <span className="author-name">{t.author}</span>
                                <span className="author-role">{t.role}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

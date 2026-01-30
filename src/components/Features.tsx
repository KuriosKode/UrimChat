import { MessageSquareText, Lock, Network } from 'lucide-react';
import { motion } from 'framer-motion';
import './Features.css';

export default function Features() {
    const features = [
        {
            icon: <MessageSquareText size={28} />,
            title: "Smart Replies",
            text: "Smart replies with coratimate smart messages and tacinish chats.",
            colorClass: "icon-blue-orange"
        },
        {
            icon: <Lock size={28} />,
            title: "Secure & Private",
            text: "Secure & private in aoll protective chats and nurh your necessority.",
            colorClass: "icon-orange-blue"
        },
        {
            icon: <Network size={28} />,
            title: "Seamless Integration",
            text: "Seamess Integration etc with seamless integration and customience.",
            colorClass: "icon-purple-orange"
        }
    ];

    return (
        <section className="features">
            <motion.h2
                className="features-section-title"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                Features
            </motion.h2>

            <div className="features-grid">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        className="feature-item"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <div className={`feature-icon-wrapper ${feature.colorClass}`}>
                            {feature.icon}
                        </div>
                        <h3 className="feature-title">{feature.title}</h3>
                        <p className="feature-text">{feature.text}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

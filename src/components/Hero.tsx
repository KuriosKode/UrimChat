import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import heroImage from '../assets/hero-phone.png';
import WaitlistForm from './WaitlistForm';
import { Play } from 'lucide-react';

export default function Hero() {
    const heroRef = useRef<HTMLDivElement>(null);
    const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

    return (
        <section className="hero" ref={heroRef}>
            <div className="hero-container">
                <div className="hero-text-content">
                    <motion.h1
                        className="hero-title"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        AI-First Messaging <br />
                        <span className="hero-title-highlight">for Everyone.</span>
                    </motion.h1>

                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    >
                        Communicate faster and smarter with intelligent replies, secure chats,
                        and seamless integration. The future of messaging is here.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    >
                        <button className="cta-primary" onClick={() => setIsWaitlistOpen(true)}>
                            Get Started
                        </button>
                        <button className="cta-secondary">
                            <Play size={20} fill="currentColor" />
                            Watch Demo
                        </button>
                    </motion.div>
                </div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                >
                    <motion.img
                        src={heroImage}
                        alt="Urim App Interface"
                        className="hero-image"
                        animate={{ y: [0, -15, 0] }}
                        transition={{
                            repeat: Infinity,
                            duration: 6,
                            ease: "easeInOut"
                        }}
                    />
                </motion.div>
            </div>

            <WaitlistForm
                isOpen={isWaitlistOpen}
                onClose={() => setIsWaitlistOpen(false)}
            />
        </section>
    );
}

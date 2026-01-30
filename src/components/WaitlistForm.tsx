import { useState } from 'react';
import { X, Check } from 'lucide-react';
import './WaitlistForm.css';

interface WaitlistFormProps {
    isOpen: boolean;
    onClose: () => void;
}

const API_URL = 'http://localhost:3001/api/waitlist';

export default function WaitlistForm({ isOpen, onClose }: WaitlistFormProps) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setIsSuccess(true);
                setName('');
                setEmail('');
            } else {
                setError(data.message || 'Something went wrong');
            }
        } catch (err) {
            setError('Failed to connect. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        setIsSuccess(false);
        setError('');
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-button" onClick={handleClose}>
                    <X size={24} />
                </button>

                {isSuccess ? (
                    <div className="success-message">
                        <div className="success-icon">
                            <Check size={40} />
                        </div>
                        <h3>You're on the list!</h3>
                        <p>We'll notify you when Urim is ready for you.</p>
                        <button className="secondary-button" onClick={handleClose}>
                            Close
                        </button>
                    </div>
                ) : (
                    <>
                        <h2 className="modal-title">Join the waiting list</h2>
                        <p className="modal-subtitle">
                            Be the first to experience the future of messaging.
                        </p>

                        {error && <p className="error-message">{error}</p>}

                        <form onSubmit={handleSubmit} className="waitlist-form">
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your Name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>

                            <button type="submit" className="submit-button" disabled={isSubmitting}>
                                {isSubmitting ? 'Joining...' : 'Join Waitlist'}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}


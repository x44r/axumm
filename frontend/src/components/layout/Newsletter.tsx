import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // Add subscriber to Brevo list
      const response = await fetch('https://api.brevo.com/v3/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': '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'
        },
        body: JSON.stringify({
          email: email,
          listIds: [2],
          updateEnabled: true,
          attributes: {
            SUBSCRIBED_DATE: new Date().toISOString()
          }
        })
      });

      if (response.ok || response.status === 400) {
        setStatus('success');
        setMessage('✓ Subscribed! Welcome to Nesu Market family.');
        setEmail('');
      } else {
        const errorData = await response.json();
        setStatus('error');
        setMessage(errorData.message || 'Subscription failed. Please try again.');
      }
    } catch (error) {
      console.error('Subscription error:', error);
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }

    setTimeout(() => {
      setStatus('idle');
      setMessage('');
    }, 5000);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#7CB342] to-[#689F38]">
      <div className="container mx-auto px-4 text-center">
        <div className="text-6xl mb-6">📧</div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Get Fresh Deals in Your Inbox
        </h2>
        <p className="text-xl text-white/90 mb-8">
          Subscribe for exclusive offers, recipes, and weekly specials
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
          <div className="flex items-center space-x-2 text-white">
            <span>✓</span>
            <span>10% off your first order</span>
          </div>
          <div className="flex items-center space-x-2 text-white">
            <span>✓</span>
            <span>Weekly recipe ideas</span>
          </div>
          <div className="flex items-center space-x-2 text-white">
            <span>✓</span>
            <span>Early access to sales</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/30"
              required
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={status === 'loading'}
              className="bg-[#FF9800] hover:bg-[#F57C00] text-white px-8 py-4 rounded-full font-bold transition-colors disabled:opacity-50"
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe →'}
            </motion.button>
          </div>
        </form>

        {message && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 font-semibold ${
              status === 'success' ? 'text-white' : 'text-red-200'
            }`}
          >
            {message}
          </motion.p>
        )}

        <p className="text-white/70 text-sm mt-6">
          We respect your privacy. Unsubscribe anytime. • Join 15,000+ subscribers
        </p>
      </div>
    </section>
  );
};

export default Newsletter;

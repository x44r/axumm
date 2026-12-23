import React, { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';

interface Props {
  total: number;
  itemCount: number;
  onClose: () => void;
  onConfirm: () => void;
}

const CheckoutModal: React.FC<Props> = ({ total, itemCount, onClose, onConfirm }) => {
  const [step, setStep] = useState<'form' | 'confirm'>('form');
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirm');
  };

  if (step === 'confirm') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
        <div className="absolute inset-0 bg-[#2C1810]/70 backdrop-blur-sm" />
        <div className="relative bg-[#FAF7F2] w-full max-w-md p-10 text-center shadow-2xl">
          <CheckCircle className="w-16 h-16 text-[#D4AF37] mx-auto mb-4" />
          <h2 className="font-serif text-3xl text-[#2C1810] mb-2">Order Received</h2>
          <div className="divider-gold" />
          <p className="text-sm text-[#2C1810]/60 mb-2">
            Thank you, <strong>{form.name}</strong>. Your order of{' '}
            <strong>{itemCount} {itemCount === 1 ? 'piece' : 'pieces'}</strong> has been noted.
          </p>
          <p className="text-sm text-[#2C1810]/60 mb-6">
            Total: <strong className="font-serif text-[#2C1810]">{total.toLocaleString()} ETB</strong>
          </p>
          <p className="text-xs tracking-wider text-[#2C1810]/40 uppercase mb-6">
            This is a demo — no real payment was processed
          </p>
          <button onClick={onConfirm} className="btn-gold w-full py-4">
            Continue Browsing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-[#2C1810]/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#FAF7F2] w-full max-w-lg shadow-2xl">
        <div className="flex items-center justify-between px-8 py-5 border-b border-[#E8DDD0]">
          <h2 className="font-serif text-2xl text-[#2C1810]">Checkout</h2>
          <button onClick={onClose} className="p-1 text-[#2C1810]/40 hover:text-[#2C1810]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-6 space-y-4">
          <div className="bg-[#F0EAE0] px-4 py-3 flex justify-between text-sm mb-2">
            <span className="text-[#2C1810]/60">{itemCount} {itemCount === 1 ? 'piece' : 'pieces'}</span>
            <span className="font-serif text-[#2C1810]">{total.toLocaleString()} ETB</span>
          </div>

          <div>
            <label className="text-[10px] tracking-widest uppercase text-[#2C1810]/50 block mb-1">Full Name</label>
            <input required className="input-museum" placeholder="Your name"
              value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="text-[10px] tracking-widest uppercase text-[#2C1810]/50 block mb-1">Email</label>
            <input required type="email" className="input-museum" placeholder="your@email.com"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="text-[10px] tracking-widest uppercase text-[#2C1810]/50 block mb-1">Phone</label>
            <input required className="input-museum" placeholder="+251 9xx xxx xxx"
              value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="text-[10px] tracking-widest uppercase text-[#2C1810]/50 block mb-1">Delivery Address</label>
            <input required className="input-museum" placeholder="City, neighbourhood"
              value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
          </div>

          <div className="pt-2">
            <button type="submit" className="btn-gold w-full py-4">Place Order (Demo)</button>
            <p className="text-center text-xs text-[#2C1810]/30 mt-3 tracking-wider uppercase">
              No real payment — demonstration only
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutModal;

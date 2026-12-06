import React, { useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';

export const AboutView: React.FC<{ onExplore: () => void }> = ({ onExplore }) => (
  <section className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-6 sm:p-8 space-y-6">
    <div className="max-w-2xl">
      <h1 className="text-2xl font-extrabold text-[#0F356E]">
        About <span className="text-[#0F52BA]">Dhaga</span>{' '}
        <span className="text-[#E11D2E]">Bazar</span>
      </h1>
      <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
        Dhaga Bazar is your online shopping partner built to deliver dependable
        everyday fashion, electronics, home essentials, and lifestyle goods
        across India at honest prices.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-4 rounded-lg bg-[#F5F9FF] border border-blue-100 space-y-1.5">
        <ShieldCheck className="w-6 h-6 text-[#0F52BA]" />
        <h2 className="text-sm font-bold text-slate-900">Best Quality Promise</h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          Every garment, footwear pair, and electronic device undergoes strict
          quality checks before dispatch.
        </p>
      </div>
      <div className="p-4 rounded-lg bg-[#F5F9FF] border border-blue-100 space-y-1.5">
        <Truck className="w-6 h-6 text-[#0F52BA]" />
        <h2 className="text-sm font-bold text-slate-900">Pan-India Delivery</h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          Fast doorstep delivery to 19,000+ PIN codes with Cash on Delivery and
          7-day hassle-free returns.
        </p>
      </div>
      <div className="p-4 rounded-lg bg-[#F5F9FF] border border-blue-100 space-y-1.5">
        <Sparkles className="w-6 h-6 text-[#E11D2E]" />
        <h2 className="text-sm font-bold text-slate-900">Always Fair Prices</h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          Direct sourcing allows savings up to 70% off MRP without compromising
          durability or finish.
        </p>
      </div>
    </div>

    <div>
      <button
        type="button"
        onClick={onExplore}
        className="px-5 py-2.5 rounded-md bg-[#1565D8] hover:bg-[#0F53B9] text-white text-sm font-semibold cursor-pointer transition-colors"
      >
        Browse Top Products
      </button>
    </div>
  </section>
);

export const ContactView: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-4">
        <h1 className="text-2xl font-extrabold text-[#0F356E]">Contact Us</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Need help with an order, sizing, or returns? Our 24x7 support team is
          always here to assist you.
        </p>

        <div className="space-y-3 pt-2 text-sm text-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#EEF5FF] text-[#0F52BA] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-500">Customer Care</div>
              <div className="font-bold tabular-nums">+91 98765 43210</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#EEF5FF] text-[#0F52BA] flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-500">Email Support</div>
              <div className="font-bold">support@dhagabazar.com</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#EEF5FF] text-[#0F52BA] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-500">Fulfillment Hub</div>
              <div className="font-bold">Sector 18, Gurugram, Haryana 122015</div>
            </div>
          </div>
        </div>
      </div>

      <div>
        {submitted ? (
          <div className="p-6 rounded-lg bg-emerald-50 border border-emerald-200 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h2 className="text-base font-bold text-slate-900">Message Received</h2>
            <p className="text-xs text-slate-600">
              Thank you for contacting Dhaga Bazar. Our team will respond within 2 hours.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-2 px-4 py-1.5 rounded-md bg-[#1565D8] text-white text-xs font-semibold cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1565D8]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1565D8]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                How can we help?
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Order ID, product query, or feedback..."
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1565D8]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-md bg-[#1565D8] hover:bg-[#0F53B9] text-white text-sm font-semibold cursor-pointer transition-colors"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

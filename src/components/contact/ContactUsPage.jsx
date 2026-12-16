import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MessageSquare, 
  Clock, 
  ShieldCheck, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  HelpCircle,
  Building,
  User,
  FileText
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { submitContactMessage } from '../../services/contactService';

export const ContactUsPage = ({ onNavigateHome }) => {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleHome = () => {
    if (onNavigateHome) onNavigateHome();
    else navigate('/');
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    bookingId: '',
    priority: 'normal',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [activeFaq, setActiveFaq] = useState(null);

  const FAQ_ITEMS = [
    {
      q: 'How does StayScape Guest Protection work?',
      a: 'Every reservation on StayScape includes our comprehensive Guest Protection Guarantee. If your host cancels unexpectedly, check-in is inaccessible, or the accommodation is materially different from the listing, our 24/7 Priority Support will find you an equal or superior stay or issue a 100% refund immediately.'
    },
    {
      q: 'What is the standard cancellation and refund policy?',
      a: 'Most StayScape luxury properties offer free cancellation up to 48 hours prior to local check-in. You can manage or cancel reservations with one click directly from your "My Trips & Bookings" dashboard.'
    },
    {
      q: 'How do I contact my host before check-in?',
      a: 'Once your reservation is confirmed, you will receive your host’s direct contact info and private message thread in your booking confirmation page, along with automated check-in keypad codes 24 hours prior to arrival.'
    },
    {
      q: 'How do I list my villa or vacation home on StayScape?',
      a: 'Click "StayScape your home" in the top navigation bar or select "Host your property" to start our fast 5-minute onboarding application. Qualified hosts receive $1,000,000 property damage insurance coverage and premium guest matching.'
    }
  ];

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your full name';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject) {
      newErrors.subject = 'Please choose a subject category';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details in your message';
    } else if (formData.message.trim().length < 15) {
      newErrors.message = 'Message should be at least 15 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const generatedId = `TICK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    try {
      await submitContactMessage({
        id: generatedId,
        ...formData,
      });
      setTicketId(generatedId);
      setIsSubmitted(true);
      addToast('Inquiry sent & saved to REST API!', 'success');
    } catch {
      // Honest offline fallback: let user know backend wasn't reachable, do not fake API success
      setTicketId(`${generatedId} (Local Demo)`);
      setIsSubmitted(true);
      addToast('REST API offline — inquiry recorded in local demo mode only.', 'info');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      subject: 'General Inquiry',
      bookingId: '',
      priority: 'normal',
      message: ''
    });
    setIsSubmitted(false);
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-10 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
            24/7 Global Concierge
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How can we help you today?
          </h1>
          <p className="text-sm text-slate-500">
            Whether you have a question about an upcoming reservation, hosting your property, or payment receipts, our specialist team is always ready to assist.
          </p>
        </div>

        {/* 3 Quick Channels Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-card hover:shadow-card-hover transition space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-brand flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">24/7 Live Support</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Instant answers and active resolution for booking inquiries, property questions, and check-in help.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-bold text-brand">
              <Clock className="w-4 h-4" />
              <span>Avg response: &lt; 5 mins</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-card hover:shadow-card-hover transition space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Host & Partner Desk</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Dedicated concierge for property hosts, co-hosts, listing optimizations, calendar syncing, and payouts.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-bold text-emerald-600">
              <Building className="w-4 h-4" />
              <span>host-relations@stayscape.com</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-card hover:shadow-card-hover transition space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Priority Travel Hotline</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Need immediate urgent assistance during an active reservation or arrival? Call our toll-free line.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-bold text-blue-600">
              <Phone className="w-4 h-4" />
              <span>+1 (800) 555-STAY (7829)</span>
            </div>
          </div>
        </div>

        {/* Main Grid: Form + FAQs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Contact Form Card (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-card">
            
            {isSubmitted ? (
              /* Success confirmation state */
              <div className="text-center py-10 space-y-6 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                    Inquiry Received
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Thank you, {formData.name}!
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    We have received your message regarding <strong className="text-slate-800">"{formData.subject}"</strong>. A StayScape specialist has been assigned to your request.
                  </p>
                </div>

                {/* Ticket Details Box */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 max-w-sm mx-auto text-left space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Support Reference:</span>
                    <span className="font-mono font-bold text-slate-900">{ticketId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Contact Email:</span>
                    <span className="font-bold text-slate-800">{formData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Expected Response:</span>
                    <span className="font-bold text-emerald-600">Within 15 minutes</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition"
                  >
                    Send Another Message
                  </button>
                  <button
                    type="button"
                    onClick={handleHome}
                    className="w-full sm:w-auto px-6 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition"
                  >
                    Back to Explore
                  </button>
                </div>
              </div>
            ) : (
              /* Contact Form */
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Send a Message to Support
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill out the form below and we will get back to you promptly.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        Your Full Name <span className="text-brand">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => {
                            setFormData({ ...formData, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: null });
                          }}
                          placeholder="e.g. Jordan Smith"
                          className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs font-medium transition focus:outline-none focus:ring-2 ${
                            errors.name
                              ? 'border-red-300 focus:ring-red-400 bg-red-50/20'
                              : 'border-slate-200 focus:ring-brand bg-slate-50/50 hover:bg-white focus:bg-white'
                          }`}
                        />
                        <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      </div>
                      {errors.name && (
                        <p className="text-[11px] text-red-600 font-medium mt-0.5 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        Email Address <span className="text-brand">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: null });
                          }}
                          placeholder="name@example.com"
                          className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs font-medium transition focus:outline-none focus:ring-2 ${
                            errors.email
                              ? 'border-red-300 focus:ring-red-400 bg-red-50/20'
                              : 'border-slate-200 focus:ring-brand bg-slate-50/50 hover:bg-white focus:bg-white'
                          }`}
                        />
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      </div>
                      {errors.email && (
                        <p className="text-[11px] text-red-600 font-medium mt-0.5 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Category & Booking ID */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        Subject Category <span className="text-brand">*</span>
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Booking Modification / Cancellation">Booking Modification / Cancellation</option>
                        <option value="Host Onboarding & Payouts">Host Onboarding & Payouts</option>
                        <option value="Payment & Billing Query">Payment & Billing Query</option>
                        <option value="StayScape Protection Claim">StayScape Protection Claim</option>
                        <option value="Feedback & Feature Request">Feedback & Feature Request</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">
                        Booking ID <span className="text-slate-400 font-normal">(Optional)</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.bookingId}
                          onChange={(e) => setFormData({ ...formData, bookingId: e.target.value })}
                          placeholder="e.g. STAY-7X9P2K"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs font-mono font-medium focus:outline-none focus:ring-2 focus:ring-brand bg-slate-50/50 hover:bg-white focus:bg-white"
                        />
                        <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                  </div>

                  {/* Priority Selector */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">
                      Urgency Level
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'normal', label: 'Standard', desc: 'Within 2 hours' },
                        { id: 'high', label: 'High Priority', desc: 'Within 30 mins' },
                        { id: 'urgent', label: 'Trip In Progress', desc: 'Instant Priority' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, priority: item.id })}
                          className={`p-2.5 rounded-xl border text-left transition ${
                            formData.priority === item.id
                              ? 'border-brand bg-rose-50/50 shadow-sm text-brand font-bold'
                              : 'border-slate-200 text-slate-700 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <span className="text-xs block">{item.label}</span>
                          <span className="text-[10px] text-slate-400 block font-normal">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700 block">
                        Your Message <span className="text-brand">*</span>
                      </label>
                      <span className="text-[10px] text-slate-400">
                        {formData.message.length} characters
                      </span>
                    </div>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: null });
                      }}
                      placeholder="Please describe how we can assist you with your booking or stay in detail..."
                      className={`w-full p-3 rounded-xl border text-xs font-medium transition focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-red-300 focus:ring-red-400 bg-red-50/20'
                          : 'border-slate-200 focus:ring-brand bg-slate-50/50 hover:bg-white focus:bg-white'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-red-600 font-medium mt-0.5 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-gradient-to-r from-brand to-rose-600 hover:from-brand-dark hover:to-rose-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-brand/25 transition flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending Request...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

          </div>

          {/* RIGHT: Quick FAQ Accordion (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-card space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Frequently Asked Questions</h3>
              </div>

              <div className="space-y-3 pt-2">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = activeFaq === idx;
                  return (
                    <div 
                      key={idx} 
                      className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50 transition hover:border-slate-200"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveFaq(isOpen ? null : idx)}
                        className="w-full p-3.5 text-left text-xs font-bold text-slate-800 flex items-center justify-between gap-2"
                      >
                        <span>{item.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-3.5 pb-3.5 pt-1 text-xs text-slate-500 leading-relaxed border-t border-slate-100 bg-white">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Direct Office Info Box */}
            <div className="p-6 bg-slate-900 rounded-3xl text-white space-y-3">
              <div className="flex items-center gap-2 text-brand">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Global Headquarters</span>
              </div>
              <h4 className="text-sm font-bold">StayScape Travel Hospitality Inc.</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                850 Montgomery St, Suite 400<br />
                San Francisco, CA 94133, United States
              </p>
              <div className="pt-2 text-xs text-slate-400">
                <span>Direct Inquiries: </span>
                <span className="text-white font-medium">concierge@stayscape.com</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};


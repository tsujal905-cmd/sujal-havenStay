import React, { useState } from 'react';
import { Award, ShieldCheck, Clock, MessageSquare, Star } from 'lucide-react';
import { Modal } from '../common/Modal';
import { useToast } from '../../context/ToastContext';

export const HostSection = ({ property }) => {
  const { host } = property;
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  const [messageText, setMessageText] = useState('');
  const { addToast } = useToast();

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    addToast(`Message sent to ${host.name}! They typically reply ${host.responseTime}.`, 'success');
    setMessageText('');
    setIsMessageModalOpen(false);
  };

  return (
    <div className="py-8 border-b border-slate-100 space-y-6">
      {/* Host Card Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={host.avatar}
              alt={host.name}
              className="w-16 h-16 rounded-full object-cover shadow-card"
            />
            {host.superhost && (
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-brand text-white flex items-center justify-center shadow-sm">
                <Award className="w-3.5 h-3.5" />
              </div>
            )}
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Hosted by {host.name}
            </h3>
            <p className="text-xs text-slate-500">
              {host.superhost ? 'Superhost' : 'Host'} · {host.yearsHosting} years hosting · Joined {host.joinedDate || '2019'}
            </p>
          </div>
        </div>

        {/* Message host trigger */}
        <button
          onClick={() => setIsMessageModalOpen(true)}
          className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:border-slate-900 text-xs font-bold text-slate-800 transition shadow-subtle hover:shadow"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Message Host</span>
        </button>
      </div>

      {/* Host Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs">
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
          <div>
            <span className="font-bold text-slate-900">{host.reviewsCount || 340} Reviews</span>
            <p className="text-[11px] text-slate-500">Host rating: 4.98 ★</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <div>
            <span className="font-bold text-slate-900">Identity Verified</span>
            <p className="text-[11px] text-slate-500">Passport & phone confirmed</p>
          </div>
        </div>

        <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
          <Clock className="w-4 h-4 text-blue-600 shrink-0" />
          <div>
            <span className="font-bold text-slate-900">Response time: {host.responseTime}</span>
            <p className="text-[11px] text-slate-500">Response rate: {host.responseRate}</p>
          </div>
        </div>
      </div>

      {/* Bio */}
      {host.bio && (
        <p className="text-sm text-slate-600 leading-relaxed">
          {host.bio}
        </p>
      )}

      {/* Mobile Message Button */}
      <div className="sm:hidden">
        <button
          onClick={() => setIsMessageModalOpen(true)}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-300 text-xs font-bold text-slate-800"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Message {host.name}</span>
        </button>
      </div>

      {/* Message Modal */}
      <Modal
        isOpen={isMessageModalOpen}
        onClose={() => setIsMessageModalOpen(false)}
        title={`Message ${host.name}`}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSendMessage} className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl">
            <img src={host.avatar} alt={host.name} className="w-10 h-10 rounded-full object-cover" />
            <div>
              <p className="text-xs font-bold text-slate-900">{host.name}</p>
              <p className="text-[11px] text-slate-500">Usually responds {host.responseTime}</p>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Your Message</label>
            <textarea
              rows={4}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Hi! We are excited about staying at your place and had a quick question..."
              className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition"
          >
            Send Message
          </button>
        </form>
      </Modal>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Shield, Award, Sparkles } from 'lucide-react';
import { useFilters } from '../../context/FilterContext';

export const Footer = () => {
  const { currency } = useFilters();

  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-20 pb-20 md:pb-12 text-slate-600">
      {/* Value props bar */}
      <div className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-rose-100 text-brand flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">StayScape Protection</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Comprehensive coverage with every booking. Verified photos, 24/7 guest support, and refund guarantees.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Top 1% Superhosts</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Stay with experienced, highly rated hosts who are committed to providing outstanding stays for travelers.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Curated Luxury & Nature</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  From oceanfront Amalfi villas to hidden redwood treehouses, every listing meets strict quality standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">Support & Help</h4>
            <ul className="space-y-2.5 text-xs text-slate-500">
              <li><Link to="/contact" className="hover:text-slate-900 hover:underline">Contact Support (24/7)</Link></li>
              <li><Link to="/contact" className="hover:text-slate-900 hover:underline">Help Center & FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-slate-900 hover:underline">StayScape Protection</Link></li>
              <li><Link to="/contact" className="hover:text-slate-900 hover:underline">Cancellation options</Link></li>
              <li><Link to="/contact" className="hover:text-slate-900 hover:underline">Trust & Safety</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">Account & Access</h4>
            <ul className="space-y-2.5 text-xs text-slate-500">
              <li><Link to="/login" className="hover:text-slate-900 hover:underline">Sign In to Account</Link></li>
              <li><Link to="/signup" className="hover:text-slate-900 hover:underline">Create Free Account</Link></li>
              <li><Link to="/profile" className="hover:text-slate-900 hover:underline">My Profile & Preferences</Link></li>
              <li><Link to="/wishlist" className="hover:text-slate-900 hover:underline">Saved Wishlists</Link></li>
              <li><Link to="/trips" className="hover:text-slate-900 hover:underline">My Trips & Receipts</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">Hosting</h4>
            <ul className="space-y-2.5 text-xs text-slate-500">
              <li><Link to="/" className="hover:text-slate-900 hover:underline">StayScape your home</Link></li>
              <li><Link to="/" className="hover:text-slate-900 hover:underline">AirCover for Hosts</Link></li>
              <li><Link to="/" className="hover:text-slate-900 hover:underline">Hosting resources</Link></li>
              <li><Link to="/" className="hover:text-slate-900 hover:underline">Community forum</Link></li>
              <li><Link to="/" className="hover:text-slate-900 hover:underline">Host responsibly</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">Destinations</h4>
            <ul className="space-y-2.5 text-xs text-slate-500">
              <li><Link to="/" className="hover:text-slate-900 hover:underline">Positano & Amalfi Coast</Link></li>
              <li><Link to="/" className="hover:text-slate-900 hover:underline">Zermatt Ski Chalets</Link></li>
              <li><Link to="/" className="hover:text-slate-900 hover:underline">Ubud Eco Treehouses</Link></li>
              <li><Link to="/" className="hover:text-slate-900 hover:underline">Malibu Beachfront</Link></li>
              <li><Link to="/" className="hover:text-slate-900 hover:underline">Kyoto Machiya Townhouses</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-4">
            <span>© 2026 StayScape, Inc. All rights reserved.</span>
            <span>·</span>
            <Link to="/contact" className="hover:underline">Privacy</Link>
            <span>·</span>
            <Link to="/contact" className="hover:underline">Terms</Link>
            <span>·</span>
            <Link to="/" className="hover:underline">Sitemap</Link>
            <span>·</span>
            <Link to="/contact" className="hover:underline">Support</Link>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 font-semibold text-slate-700">
              <Globe className="w-3.5 h-3.5" />
              <span>English (US)</span>
            </div>
            <span className="font-semibold text-slate-700 uppercase">{currency}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

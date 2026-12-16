import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, MapPinOff } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[calc(100vh-14rem)] flex items-center justify-center px-4 py-16 animate-fade-in">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-rose-50 border border-brand/20 text-brand flex items-center justify-center mx-auto shadow-sm">
          <MapPinOff className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand bg-rose-50 px-3 py-1 rounded-full">
            404 • Destination Not Found
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Off the Map
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed">
            The page or vacation property you are looking for doesn't exist, has been relocated, or is temporarily unavailable.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-white text-xs font-bold rounded-xl shadow-md transition"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
          <Link
            to="/explore"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition"
          >
            <Compass className="w-4 h-4 text-slate-500" />
            <span>Explore Stays</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

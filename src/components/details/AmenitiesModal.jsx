import React from 'react';
import { 
  Wifi, 
  Tv, 
  Speaker, 
  Gamepad2, 
  BookOpen, 
  Wind, 
  Flame, 
  Sun, 
  Utensils, 
  Coffee, 
  Sparkles, 
  Wine, 
  UtensilsCrossed, 
  Waves, 
  Armchair, 
  Ship, 
  Bike, 
  Car, 
  Zap, 
  Laptop, 
  Dumbbell, 
  Key, 
  ShieldCheck, 
  Bell, 
  Heart, 
  Bath, 
  ShowerHead, 
  Shirt, 
  Bed, 
  BedDouble, 
  Mountain, 
  Compass, 
  Building2, 
  TreePine,
  Check,
  X
} from 'lucide-react';
import { AMENITIES_CATALOG } from '../../data/amenitiesList';
import { Modal } from '../common/Modal';

const ICON_MAP = {
  Waves, Mountain, Compass, Building2, TreePine, Bath, Flame, Wind, ShowerHead,
  Shirt, Bed, Sparkles, BedDouble, Wifi, Tv, Speaker, Gamepad2, BookOpen, Sun,
  Utensils, Coffee, Wine, UtensilsCrossed, Armchair, Ship, Bike, Car, Zap,
  Laptop, Dumbbell, Key, ShieldCheck, Bell, Heart
};

export const AmenitiesModal = ({ isOpen, onClose, propertyAmenities }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="What this place offers"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-8 divide-y divide-slate-100">
        {AMENITIES_CATALOG.map((group, groupIdx) => {
          // Filter items that this property has
          const items = group.items;

          return (
            <div key={group.category} className={groupIdx > 0 ? 'pt-6' : ''}>
              <h4 className="text-base font-bold text-slate-900 mb-4">
                {group.category}
              </h4>
              <div className="space-y-4">
                {items.map((item) => {
                  const Icon = ICON_MAP[item.icon] || Sparkles;
                  const isAvailable = propertyAmenities.includes(item.id);

                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between pb-3 border-b border-slate-50 ${
                        !isAvailable ? 'opacity-40 line-through text-slate-400' : 'text-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-5 h-5 ${isAvailable ? 'text-slate-700' : 'text-slate-400'}`} />
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      {isAvailable ? (
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-slate-300 shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
};

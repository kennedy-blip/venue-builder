import { useState } from 'react';
import { VenueMap } from './components/VenueMap';
import { SeatGrid } from './components/SeatGrid';
import { CartSummary } from './components/CartSummary';
import { MapBuilder } from './components/MapBuilder';

export interface Seat {
  id: string;
  row: string;
  number: number;
  section: string;
  price: number;
  tier: string;
  status: 'available' | 'selected' | 'sold';
}

export interface Section {
  id: string;
  name: string;
  color: string;
  tier: string;
  price: number;
  x: number;
  y: number;
  width: number;
  height: number;
  rows: number;
  seatsPerRow: number;
}

export interface PriceTier {
  id: string;
  name: string;
  price: number;
  color: string;
  description: string;
}

export interface VenueConfig {
  name: string;
  eventName: string;
  sections: Section[];
  priceTiers: PriceTier[];
  serviceFeePercentage: number;
  taxPercentage: number;
}

const defaultConfig: VenueConfig = {
  name: 'Grand Arena',
  eventName: 'Concert Night 2024',
  serviceFeePercentage: 10,
  taxPercentage: 8,
  priceTiers: [
    { id: 'premium', name: 'Premium', price: 150, color: '#8b5cf6', description: 'Best seats in the house' },
    { id: 'standard', name: 'Standard', price: 100, color: '#3b82f6', description: 'Great view and comfort' },
    { id: 'economy', name: 'Economy', price: 50, color: '#10b981', description: 'Budget-friendly option' },
  ],
  sections: [
    { id: 'A', name: 'Section A', color: '#8b5cf6', tier: 'premium', price: 150, x: 40, y: 10, width: 20, height: 15, rows: 8, seatsPerRow: 12 },
    { id: 'B', name: 'Section B', color: '#8b5cf6', tier: 'premium', price: 150, x: 10, y: 30, width: 20, height: 15, rows: 8, seatsPerRow: 12 },
    { id: 'C', name: 'Section C', color: '#8b5cf6', tier: 'premium', price: 150, x: 70, y: 30, width: 20, height: 15, rows: 8, seatsPerRow: 12 },
    { id: 'D', name: 'Section D', color: '#3b82f6', tier: 'standard', price: 100, x: 10, y: 50, width: 20, height: 15, rows: 8, seatsPerRow: 12 },
    { id: 'E', name: 'Section E', color: '#3b82f6', tier: 'standard', price: 100, x: 40, y: 50, width: 20, height: 15, rows: 8, seatsPerRow: 12 },
    { id: 'F', name: 'Section F', color: '#3b82f6', tier: 'standard', price: 100, x: 70, y: 50, width: 20, height: 15, rows: 8, seatsPerRow: 12 },
    { id: 'G', name: 'Section G', color: '#10b981', tier: 'economy', price: 50, x: 10, y: 70, width: 20, height: 15, rows: 8, seatsPerRow: 12 },
    { id: 'H', name: 'Section H', color: '#10b981', tier: 'economy', price: 50, x: 40, y: 70, width: 20, height: 15, rows: 8, seatsPerRow: 12 },
    { id: 'I', name: 'Section I', color: '#10b981', tier: 'economy', price: 50, x: 70, y: 70, width: 20, height: 15, rows: 8, seatsPerRow: 12 },
  ],
};

export function App() {
  const [mode, setMode] = useState<'builder' | 'selector'>('builder');
  const [venueConfig, setVenueConfig] = useState<VenueConfig>(defaultConfig);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);

  const handleSectionClick = (sectionId: string) => {
    setSelectedSection(sectionId);
  };

  const handleSeatToggle = (seat: Seat) => {
    setSelectedSeats(prev => {
      const isSelected = prev.some(s => s.id === seat.id);
      if (isSelected) {
        return prev.filter(s => s.id !== seat.id);
      } else {
        return [...prev, { ...seat, status: 'selected' }];
      }
    });
  };

  const handleRemoveSeat = (seatId: string) => {
    setSelectedSeats(prev => prev.filter(s => s.id !== seatId));
  };

  const handleClearCart = () => {
    setSelectedSeats([]);
  };

  const handleSaveConfig = (config: VenueConfig) => {
    setVenueConfig(config);
    setMode('selector');
    setSelectedSection(null);
    setSelectedSeats([]);
  };

  const currentSection = venueConfig.sections.find(s => s.id === selectedSection);

  if (mode === 'builder') {
    return (
      <MapBuilder
        config={venueConfig}
        onSave={handleSaveConfig}
        onCancel={() => setMode('selector')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center relative">
          <h1 className="text-4xl font-bold text-white mb-2">{venueConfig.name}</h1>
          <p className="text-slate-300">{venueConfig.eventName}</p>
          <button
            onClick={() => setMode('builder')}
            className="absolute top-0 right-0 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Edit Venue
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Venue Map and Price Legend */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-800 rounded-xl shadow-2xl p-6 border border-slate-700">
              <h2 className="text-2xl font-semibold text-white mb-4">Venue Map</h2>
              <VenueMap
                sections={venueConfig.sections}
                selectedSection={selectedSection}
                onSectionClick={handleSectionClick}
              />
            </div>

            {/* Price Legend */}
            <div className="bg-slate-800 rounded-xl shadow-2xl p-6 border border-slate-700">
              <h3 className="text-xl font-semibold text-white mb-4">Price Tiers</h3>
              <div className="space-y-3">
                {venueConfig.priceTiers.map(tier => (
                  <div key={tier.id} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded" style={{ backgroundColor: tier.color }}></div>
                      <div>
                        <p className="text-white font-medium">{tier.name}</p>
                        <p className="text-slate-400 text-sm">{tier.description}</p>
                      </div>
                    </div>
                    <p className="text-xl font-bold text-white">${tier.price}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-slate-600 text-sm text-slate-400">
                <p>+ {venueConfig.serviceFeePercentage}% service fee</p>
                <p>+ {venueConfig.taxPercentage}% tax</p>
              </div>
            </div>

            {/* Seat Grid */}
            {selectedSection && currentSection && (
              <div className="bg-slate-800 rounded-xl shadow-2xl p-6 border border-slate-700">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold text-white">
                    {currentSection.name}
                  </h2>
                  <button
                    onClick={() => setSelectedSection(null)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <SeatGrid
                  section={currentSection}
                  selectedSeats={selectedSeats}
                  onSeatToggle={handleSeatToggle}
                />
              </div>
            )}
          </div>

          {/* Right Column - Cart Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <CartSummary
                selectedSeats={selectedSeats}
                onRemoveSeat={handleRemoveSeat}
                onClearCart={handleClearCart}
                serviceFeePercentage={venueConfig.serviceFeePercentage}
                taxPercentage={venueConfig.taxPercentage}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { VenueConfig, Section, PriceTier } from '../App';

interface MapBuilderProps {
  config: VenueConfig;
  onSave: (config: VenueConfig) => void;
  onCancel: () => void;
}

export function MapBuilder({ config, onSave, onCancel }: MapBuilderProps) {
  const [venueName, setVenueName] = useState(config.name);
  const [eventName, setEventName] = useState(config.eventName);
  const [serviceFee, setServiceFee] = useState(config.serviceFeePercentage);
  const [tax, setTax] = useState(config.taxPercentage);
  const [priceTiers, setPriceTiers] = useState<PriceTier[]>(config.priceTiers);
  const [sections, setSections] = useState<Section[]>(config.sections);
  const [editingSection, setEditingSection] = useState<Section | null>(null);
  const [editingTier, setEditingTier] = useState<PriceTier | null>(null);
  const [activeTab, setActiveTab] = useState<'basic' | 'tiers' | 'sections'>('basic');

  const handleAddTier = () => {
    const newTier: PriceTier = {
      id: `tier-${Date.now()}`,
      name: 'New Tier',
      price: 100,
      color: '#6366f1',
      description: 'New price tier',
    };
    setPriceTiers([...priceTiers, newTier]);
    setEditingTier(newTier);
  };

  const handleUpdateTier = (tier: PriceTier) => {
    setPriceTiers(priceTiers.map(t => t.id === tier.id ? tier : t));
    setEditingTier(null);
  };

  const handleDeleteTier = (tierId: string) => {
    setPriceTiers(priceTiers.filter(t => t.id !== tierId));
    // Update sections that use this tier
    setSections(sections.filter(s => s.tier !== tierId));
  };

  const handleAddSection = () => {
    const newSection: Section = {
      id: `section-${Date.now()}`,
      name: `Section ${sections.length + 1}`,
      color: priceTiers[0]?.color || '#6366f1',
      tier: priceTiers[0]?.id || 'default',
      price: priceTiers[0]?.price || 100,
      x: 10,
      y: 10,
      width: 20,
      height: 15,
      rows: 8,
      seatsPerRow: 12,
    };
    setSections([...sections, newSection]);
    setEditingSection(newSection);
  };

  const handleUpdateSection = (section: Section) => {
    setSections(sections.map(s => s.id === section.id ? section : s));
    setEditingSection(null);
  };

  const handleDeleteSection = (sectionId: string) => {
    setSections(sections.filter(s => s.id !== sectionId));
    if (editingSection?.id === sectionId) {
      setEditingSection(null);
    }
  };

  const handleSave = () => {
    const newConfig: VenueConfig = {
      name: venueName,
      eventName: eventName,
      serviceFeePercentage: serviceFee,
      taxPercentage: tax,
      priceTiers,
      sections,
    };
    onSave(newConfig);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Venue Builder</h1>
          <p className="text-slate-300">Customize your venue layout, pricing, and sections</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('basic')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'basic'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            Basic Info
          </button>
          <button
            onClick={() => setActiveTab('tiers')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'tiers'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            Price Tiers ({priceTiers.length})
          </button>
          <button
            onClick={() => setActiveTab('sections')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'sections'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            Sections ({sections.length})
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Form */}
          <div className="lg:col-span-2">
            {activeTab === 'basic' && (
              <div className="bg-slate-800 rounded-xl shadow-2xl p-6 border border-slate-700">
                <h2 className="text-2xl font-semibold text-white mb-6">Basic Information</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Venue Name
                    </label>
                    <input
                      type="text"
                      value={venueName}
                      onChange={(e) => setVenueName(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="e.g., Madison Square Garden"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Event Name
                    </label>
                    <input
                      type="text"
                      value={eventName}
                      onChange={(e) => setEventName(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="e.g., Summer Concert 2024"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Service Fee (%)
                      </label>
                      <input
                        type="number"
                        value={serviceFee}
                        onChange={(e) => setServiceFee(Number(e.target.value))}
                        className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        min="0"
                        max="100"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Tax (%)
                      </label>
                      <input
                        type="number"
                        value={tax}
                        onChange={(e) => setTax(Number(e.target.value))}
                        className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        min="0"
                        max="100"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'tiers' && (
              <div className="bg-slate-800 rounded-xl shadow-2xl p-6 border border-slate-700">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-semibold text-white">Price Tiers</h2>
                  <button
                    onClick={handleAddTier}
                    className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Tier
                  </button>
                </div>

                <div className="space-y-4">
                  {priceTiers.map((tier) => (
                    <div
                      key={tier.id}
                      className="p-4 bg-slate-700/50 rounded-lg border border-slate-600 hover:border-slate-500 transition-colors"
                    >
                      {editingTier?.id === tier.id ? (
                        <TierEditor
                          tier={tier}
                          onSave={handleUpdateTier}
                          onCancel={() => setEditingTier(null)}
                        />
                      ) : (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div
                              className="w-12 h-12 rounded-lg"
                              style={{ backgroundColor: tier.color }}
                            ></div>
                            <div>
                              <h3 className="text-lg font-semibold text-white">{tier.name}</h3>
                              <p className="text-sm text-slate-400">{tier.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="text-2xl font-bold text-white">${tier.price}</p>
                            <button
                              onClick={() => setEditingTier(tier)}
                              className="p-2 text-slate-400 hover:text-white transition-colors"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDeleteTier(tier.id)}
                              className="p-2 text-red-400 hover:text-red-300 transition-colors"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'sections' && (
              <div className="bg-slate-800 rounded-xl shadow-2xl p-6 border border-slate-700">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-semibold text-white">Sections</h2>
                  <button
                    onClick={handleAddSection}
                    className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Section
                  </button>
                </div>

                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                  {sections.map((section) => (
                    <div
                      key={section.id}
                      className="p-4 bg-slate-700/50 rounded-lg border border-slate-600 hover:border-slate-500 transition-colors"
                    >
                      {editingSection?.id === section.id ? (
                        <SectionEditor
                          section={section}
                          priceTiers={priceTiers}
                          onSave={handleUpdateSection}
                          onCancel={() => setEditingSection(null)}
                        />
                      ) : (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div
                              className="w-12 h-12 rounded-lg"
                              style={{ backgroundColor: section.color }}
                            ></div>
                            <div>
                              <h3 className="text-lg font-semibold text-white">{section.name}</h3>
                              <p className="text-sm text-slate-400">
                                {section.rows} rows × {section.seatsPerRow} seats = {section.rows * section.seatsPerRow} seats
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="text-xl font-bold text-white">${section.price}</p>
                            <button
                              onClick={() => setEditingSection(section)}
                              className="p-2 text-slate-400 hover:text-white transition-colors"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDeleteSection(section.id)}
                              className="p-2 text-red-400 hover:text-red-300 transition-colors"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Preview */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800 rounded-xl shadow-2xl p-6 border border-slate-700 sticky top-8">
              <h3 className="text-xl font-semibold text-white mb-4">Preview</h3>
              <div className="bg-slate-900 rounded-lg p-4 mb-6">
                <div className="relative w-full" style={{ paddingBottom: '100%' }}>
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                    {/* Stage */}
                    <rect x="30" y="2" width="40" height="4" fill="#f59e0b" rx="1" />
                    <text x="50" y="5" textAnchor="middle" fill="#ffffff" fontSize="2" dy="0.5">STAGE</text>
                    
                    {/* Sections */}
                    {sections.map((section) => (
                      <g key={section.id}>
                        <rect
                          x={section.x}
                          y={section.y}
                          width={section.width}
                          height={section.height}
                          fill={section.color}
                          stroke="#1e293b"
                          strokeWidth="0.5"
                          rx="1"
                          opacity="0.8"
                        />
                        <text
                          x={section.x + section.width / 2}
                          y={section.y + section.height / 2}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="3"
                          fontWeight="bold"
                          dy="0.5"
                        >
                          {section.name}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-3 bg-slate-700/50 rounded-lg">
                  <p className="text-sm text-slate-400">Total Sections</p>
                  <p className="text-2xl font-bold text-white">{sections.length}</p>
                </div>
                <div className="p-3 bg-slate-700/50 rounded-lg">
                  <p className="text-sm text-slate-400">Total Seats</p>
                  <p className="text-2xl font-bold text-white">
                    {sections.reduce((sum, s) => sum + (s.rows * s.seatsPerRow), 0)}
                  </p>
                </div>
                <div className="p-3 bg-slate-700/50 rounded-lg">
                  <p className="text-sm text-slate-400">Price Range</p>
                  <p className="text-2xl font-bold text-white">
                    ${Math.min(...priceTiers.map(t => t.price))} - ${Math.max(...priceTiers.map(t => t.price))}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  onClick={handleSave}
                  className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all font-medium"
                >
                  Save & Go to Selector
                </button>
                <button
                  onClick={onCancel}
                  className="w-full px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Tier Editor Component
function TierEditor({ tier, onSave, onCancel }: { tier: PriceTier; onSave: (tier: PriceTier) => void; onCancel: () => void }) {
  const [editedTier, setEditedTier] = useState(tier);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
          <input
            type="text"
            value={editedTier.name}
            onChange={(e) => setEditedTier({ ...editedTier, name: e.target.value })}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-amber-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Price ($)</label>
          <input
            type="number"
            value={editedTier.price}
            onChange={(e) => setEditedTier({ ...editedTier, price: Number(e.target.value) })}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
        <input
          type="text"
          value={editedTier.description}
          onChange={(e) => setEditedTier({ ...editedTier, description: e.target.value })}
          className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-amber-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Color</label>
        <div className="flex gap-2">
          <input
            type="color"
            value={editedTier.color}
            onChange={(e) => setEditedTier({ ...editedTier, color: e.target.value })}
            className="w-16 h-10 bg-slate-800 border border-slate-600 rounded-lg cursor-pointer"
          />
          <input
            type="text"
            value={editedTier.color}
            onChange={(e) => setEditedTier({ ...editedTier, color: e.target.value })}
            className="flex-1 px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onSave(editedTier)}
          className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm font-medium"
        >
          Save
        </button>
        <button
          onClick={onCancel}
          className="flex-1 px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm font-medium"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

// Section Editor Component
function SectionEditor({ section, priceTiers, onSave, onCancel }: { section: Section; priceTiers: PriceTier[]; onSave: (section: Section) => void; onCancel: () => void }) {
  const [editedSection, setEditedSection] = useState(section);

  const handleTierChange = (tierId: string) => {
    const tier = priceTiers.find(t => t.id === tierId);
    if (tier) {
      setEditedSection({
        ...editedSection,
        tier: tier.id,
        price: tier.price,
        color: tier.color,
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
          <input
            type="text"
            value={editedSection.name}
            onChange={(e) => setEditedSection({ ...editedSection, name: e.target.value })}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-amber-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Price Tier</label>
          <select
            value={editedSection.tier}
            onChange={(e) => handleTierChange(e.target.value)}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-amber-500"
          >
            {priceTiers.map(tier => (
              <option key={tier.id} value={tier.id}>{tier.name} (${tier.price})</option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Rows</label>
          <input
            type="number"
            value={editedSection.rows}
            onChange={(e) => setEditedSection({ ...editedSection, rows: Number(e.target.value) })}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-amber-500"
            min="1"
            max="26"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Seats per Row</label>
          <input
            type="number"
            value={editedSection.seatsPerRow}
            onChange={(e) => setEditedSection({ ...editedSection, seatsPerRow: Number(e.target.value) })}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-amber-500"
            min="1"
            max="50"
          />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">X</label>
          <input
            type="number"
            value={editedSection.x}
            onChange={(e) => setEditedSection({ ...editedSection, x: Number(e.target.value) })}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-amber-500"
            min="0"
            max="100"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Y</label>
          <input
            type="number"
            value={editedSection.y}
            onChange={(e) => setEditedSection({ ...editedSection, y: Number(e.target.value) })}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-amber-500"
            min="0"
            max="100"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Width</label>
          <input
            type="number"
            value={editedSection.width}
            onChange={(e) => setEditedSection({ ...editedSection, width: Number(e.target.value) })}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-amber-500"
            min="5"
            max="50"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Height</label>
          <input
            type="number"
            value={editedSection.height}
            onChange={(e) => setEditedSection({ ...editedSection, height: Number(e.target.value) })}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-amber-500"
            min="5"
            max="50"
          />
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onSave(editedSection)}
          className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm font-medium"
        >
          Save
        </button>
        <button
          onClick={onCancel}
          className="flex-1 px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm font-medium"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

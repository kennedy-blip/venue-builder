import { Section } from '../App';
import { cn } from '../utils/cn';

interface VenueMapProps {
  sections: Section[];
  selectedSection: string | null;
  onSectionClick: (sectionId: string) => void;
}

export function VenueMap({ sections, selectedSection, onSectionClick }: VenueMapProps) {
  return (
    <div className="relative w-full bg-slate-900 rounded-lg p-8 border border-slate-700">
      {/* Stage */}
      <div className="mb-8 flex justify-center">
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-12 py-4 rounded-lg shadow-lg">
          <div className="text-center font-bold text-lg">STAGE</div>
        </div>
      </div>

      {/* Venue Layout */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-auto"
        style={{ minHeight: '400px' }}
      >
        {sections.map((section) => (
          <g key={section.id}>
            {/* Section Rectangle */}
            <rect
              x={section.x}
              y={section.y}
              width={section.width}
              height={section.height}
              fill={section.color}
              stroke={selectedSection === section.id ? '#fbbf24' : '#475569'}
              strokeWidth={selectedSection === section.id ? '0.5' : '0.2'}
              className={cn(
                'cursor-pointer transition-all duration-200',
                selectedSection === section.id
                  ? 'opacity-100 drop-shadow-lg'
                  : 'opacity-70 hover:opacity-90'
              )}
              onClick={() => onSectionClick(section.id)}
              rx="1"
            />
            
            {/* Section Label */}
            <text
              x={section.x + section.width / 2}
              y={section.y + section.height / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              className="pointer-events-none select-none fill-white font-bold text-[4px]"
            >
              {section.name}
            </text>
            
            {/* Price Label */}
            <text
              x={section.x + section.width / 2}
              y={section.y + section.height / 2 + 3}
              textAnchor="middle"
              dominantBaseline="middle"
              className="pointer-events-none select-none fill-white text-[2.5px] opacity-90"
            >
              ${section.price}
            </text>
          </g>
        ))}
      </svg>

      {/* Instructions */}
      <div className="mt-6 text-center text-slate-400 text-sm">
        Click on a section to view available seats
      </div>
    </div>
  );
}

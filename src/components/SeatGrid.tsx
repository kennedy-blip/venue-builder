import { useMemo } from 'react';
import { Seat, Section } from '../App';
import { cn } from '../utils/cn';

interface SeatGridProps {
  section: Section;
  selectedSeats: Seat[];
  onSeatToggle: (seat: Seat) => void;
}

export function SeatGrid({ section, selectedSeats, onSeatToggle }: SeatGridProps) {
  // Generate seats for the section
  const seats = useMemo(() => {
    const rows = Array.from({ length: section.rows }, (_, i) => String.fromCharCode(65 + i));
    const seatsPerRow = section.seatsPerRow;
    const generatedSeats: Seat[] = [];
    const soldSeats = new Set([
      'A-3', 'A-4', 'B-7', 'C-5', 'C-6', 'D-2', 'E-9', 'F-1', 'G-8', 'H-4'
    ]);

    rows.forEach(row => {
      for (let i = 1; i <= seatsPerRow; i++) {
        const seatKey = `${row}-${i}`;
        const isSold = soldSeats.has(seatKey);
        generatedSeats.push({
          id: `${section.id}-${seatKey}`,
          row,
          number: i,
          section: section.id,
          price: section.price,
          tier: section.tier,
          status: isSold ? 'sold' : 'available',
        });
      }
    });

    return generatedSeats;
  }, [section]);

  const getSeatStatus = (seat: Seat): 'available' | 'selected' | 'sold' => {
    if (seat.status === 'sold') return 'sold';
    return selectedSeats.some(s => s.id === seat.id) ? 'selected' : 'available';
  };

  const groupedSeats = useMemo(() => {
    const groups: { [key: string]: Seat[] } = {};
    seats.forEach(seat => {
      if (!groups[seat.row]) {
        groups[seat.row] = [];
      }
      groups[seat.row].push(seat);
    });
    return groups;
  }, [seats]);

  return (
    <div className="space-y-6">
      {/* Screen/Stage indicator for section */}
      <div className="flex justify-center mb-6">
        <div className="bg-slate-700 text-slate-300 px-8 py-2 rounded text-sm">
          ← STAGE
        </div>
      </div>

      {/* Seat Grid */}
      <div className="space-y-3">
        {Object.entries(groupedSeats).map(([row, rowSeats]) => (
          <div key={row} className="flex items-center gap-2">
            {/* Row Label */}
            <div className="w-8 text-center font-semibold text-slate-300 text-sm">
              {row}
            </div>

            {/* Seats */}
            <div className="flex gap-1 flex-1 justify-center">
              {rowSeats.map((seat, idx) => {
                const status = getSeatStatus(seat);
                
                return (
                  <div key={seat.id} className="flex items-center">
                    {/* Add aisle after seat 6 */}
                    {idx === 6 && <div className="w-4" />}
                    
                    <button
                      onClick={() => status !== 'sold' && onSeatToggle(seat)}
                      disabled={status === 'sold'}
                      className={cn(
                        'w-8 h-8 rounded-md text-xs font-medium transition-all duration-200',
                        'flex items-center justify-center',
                        status === 'available' && 'bg-slate-700 text-slate-300 hover:bg-slate-600 hover:scale-110 cursor-pointer',
                        status === 'selected' && 'bg-amber-500 text-white scale-110 shadow-lg shadow-amber-500/50',
                        status === 'sold' && 'bg-slate-900 text-slate-600 cursor-not-allowed opacity-50'
                      )}
                      title={`Row ${seat.row}, Seat ${seat.number} - $${seat.price}`}
                    >
                      {seat.number}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Row Label (right side) */}
            <div className="w-8 text-center font-semibold text-slate-300 text-sm">
              {row}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-8 pt-6 border-t border-slate-700">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-slate-700 rounded-md"></div>
          <span className="text-slate-300 text-sm">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-amber-500 rounded-md"></div>
          <span className="text-slate-300 text-sm">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-slate-900 rounded-md opacity-50"></div>
          <span className="text-slate-300 text-sm">Sold</span>
        </div>
      </div>
    </div>
  );
}

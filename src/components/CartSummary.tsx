import { Seat } from '../App';

interface CartSummaryProps {
  selectedSeats: Seat[];
  onRemoveSeat: (seatId: string) => void;
  onClearCart: () => void;
  serviceFeePercentage?: number;
  taxPercentage?: number;
}

export function CartSummary({ selectedSeats, onRemoveSeat, onClearCart, serviceFeePercentage = 10, taxPercentage = 0 }: CartSummaryProps) {
  const subtotal = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
  const serviceFee = subtotal * (serviceFeePercentage / 100);
  const tax = subtotal * (taxPercentage / 100);
  const total = subtotal + serviceFee + tax;

  return (
    <div className="bg-slate-800 rounded-xl shadow-2xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-white">Cart Summary</h2>
        {selectedSeats.length > 0 && (
          <button
            onClick={onClearCart}
            className="text-sm text-red-400 hover:text-red-300 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {selectedSeats.length === 0 ? (
        <div className="text-center py-12">
          <svg
            className="w-16 h-16 mx-auto text-slate-600 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <p className="text-slate-400">Your cart is empty</p>
          <p className="text-slate-500 text-sm mt-2">Select seats to get started</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Selected Seats List */}
          <div className="max-h-64 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
            {selectedSeats.map((seat) => (
              <div
                key={seat.id}
                className="bg-slate-700 rounded-lg p-3 flex items-center justify-between hover:bg-slate-650 transition-colors"
              >
                <div className="flex-1">
                  <div className="text-white font-medium">
                    Section {seat.section} · Row {seat.row} · Seat {seat.number}
                  </div>
                  <div className="text-slate-400 text-sm mt-1">
                    <span className="inline-block px-2 py-0.5 bg-slate-800 rounded text-xs capitalize">
                      {seat.tier}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-amber-400 font-semibold">${seat.price}</span>
                  <button
                    onClick={() => onRemoveSeat(seat.id)}
                    className="text-slate-400 hover:text-red-400 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Details */}
          <div className="border-t border-slate-700 pt-4 space-y-3">
            <div className="flex justify-between text-slate-300">
              <span>Subtotal ({selectedSeats.length} {selectedSeats.length === 1 ? 'seat' : 'seats'})</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Service Fee ({serviceFeePercentage}%)</span>
              <span>${serviceFee.toFixed(2)}</span>
            </div>
            {taxPercentage > 0 && (
              <div className="flex justify-between text-slate-300">
                <span>Tax ({taxPercentage}%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t border-slate-700 pt-3 flex justify-between text-xl font-bold text-white">
              <span>Total</span>
              <span className="text-amber-400">${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Checkout Button */}
          <button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105">
            Proceed to Checkout
          </button>

          {/* Additional Info */}
          <div className="bg-slate-900 rounded-lg p-3 text-xs text-slate-400">
            <div className="flex items-start gap-2">
              <svg className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p>Seats are held for 10 minutes. Complete checkout to secure your selection.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

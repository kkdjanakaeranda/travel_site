import React from "react";
import { formatPrice } from "../../utils/formatters";
import { TourAddOn } from "../../types";

interface BookingSummaryProps {
  basePrice: number;
  adults: number;
  children: number;
  selectedAddOns: TourAddOn[];
  tourTitle: string;
  travelDate: string;
  className?: string;
}

export const BookingSummary: React.FC<BookingSummaryProps> = ({
  basePrice,
  adults,
  children,
  selectedAddOns,
  tourTitle,
  travelDate,
  className,
}) => {
  const adultSubtotal = basePrice * adults;
  const childSubtotal = basePrice * 0.7 * children;
  const travellersSubtotal = adultSubtotal + childSubtotal;
  const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
  const total = travellersSubtotal + addOnsTotal;

  return (
    <div className={className}>
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft-sm space-y-5">
        <h3 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
          Trip Fare Breakdown
        </h3>
        <div>
          <p className="text-xs font-semibold text-slate-800 line-clamp-1">{tourTitle}</p>
          <p className="text-xs text-slate-500 mt-0.5">Date: {travelDate || "Select date in step 1"}</p>
        </div>
        <div className="space-y-2.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
          <div className="flex justify-between">
            <span>{adults} Adult(s) × {formatPrice(basePrice)}</span>
            <span className="font-semibold text-slate-800">{formatPrice(adultSubtotal)}</span>
          </div>
          {children > 0 && (
            <div className="flex justify-between">
              <span>{children} Child(ren) (30% off)</span>
              <span className="font-semibold text-slate-800">{formatPrice(childSubtotal)}</span>
            </div>
          )}
          {selectedAddOns.map((addon) => (
            <div key={addon.id} className="flex justify-between text-slate-500">
              <span className="line-clamp-1">{addon.name}</span>
              <span className="font-semibold text-slate-800">+{formatPrice(addon.price)}</span>
            </div>
          ))}
        </div>
        <div className="pt-4 border-t border-slate-200 flex items-baseline justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Investment</span>
            <p className="text-[10px] text-slate-400">All local taxes & park permits included</p>
          </div>
          <span className="text-2xl font-bold font-display text-[#0F766E]">
            {formatPrice(total)}
          </span>
        </div>
      </div>
    </div>
  );
};

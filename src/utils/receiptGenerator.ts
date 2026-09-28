import { Booking } from "../types";
import { formatPrice } from "./formatters";

export function downloadBookingReceipt(booking: Booking) {
  const line = "=".repeat(60);
  const divider = "-".repeat(60);

  const receiptContent = `
${line}
                   WANDERLUXE EXPEDITIONS
             OFFICIAL CONFIRMATION & TAX RECEIPT
${line}

BOOKING REFERENCE  : ${booking.bookingNumber}
DATE ISSUED        : ${booking.bookingDate || new Date().toISOString().split("T")[0]}
STATUS             : ${booking.status.toUpperCase()}

JOURNEY PARTICULARS
${divider}
Tour Name          : ${booking.tourTitle}
Destination        : ${booking.location}
Duration           : ${booking.duration}
Scheduled Date     : ${booking.travelDate}
Travellers         : ${booking.travellers?.adults || 1} Adult(s)${booking.travellers?.children ? `, ${booking.travellers.children} Child(ren)` : ""}

LEAD TRAVELLER
${divider}
Full Name          : ${(booking.travellerDetails as any)?.firstName || ""} ${(booking.travellerDetails as any)?.lastName || ""}
Email              : ${(booking.travellerDetails as any)?.email || "N/A"}
Phone / WhatsApp   : ${(booking.travellerDetails as any)?.phone || "N/A"}
Country            : ${(booking.travellerDetails as any)?.country || "N/A"}

FINANCIAL BREAKDOWN
${divider}
Base Expedition    : ${formatPrice(booking.basePrice * (booking.travellers?.adults || 1) + booking.basePrice * 0.7 * (booking.travellers?.children || 0))}
Selected Add-ons   : ${(booking.addOns || []).map((a: any) => `\n  + ${a.name} (${formatPrice(a.price)})`).join("") || " None"}
Total Amount Paid  : ${formatPrice(booking.totalAmount)}
Currency           : ${booking.currency || "USD"}
Payment Method     : Authorized Card Guarantee (256-Bit SSL)

IMPORTANT TRAVEL NOTES
${divider}
• Please arrive at least 30 minutes prior to planned departures.
• Valid international passport with minimum 6 months validity required.
• Free cancellation permitted up to 30 days prior to departure.

WanderLuxe Headquarters
Level 12, West Tower, World Trade Center, Colombo 01, Sri Lanka
Email: concierge@wanderluxe.com | 24/7 Hotline: +94 11 234 5678
${line}
`.trim();

  const blob = new Blob([receiptContent], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `WanderLuxe-Receipt-${booking.bookingNumber}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

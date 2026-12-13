/**
 * Central brand and contact details for EventSpot.
 *
 * Every page that shows contact information (Footer, Contact, Terms,
 * Privacy) reads from this file so the details stay consistent.
 * NOTE: replace the placeholder phone number and confirm the email
 * address before launch.
 */
export const SITE = {
  name: "EventSpot",
  tagline: "Event Venue Booking Platform",
  email: "eventspot56@gmail.com",
  phone: {
    display: "+92-300-0000000",
    tel: "+923000000000",
  },
  address: {
    lines: ["Green Chowk, Mingora", "Swat, Khyber Pakhtunkhwa", "Pakistan"],
    short: "Mingora, Swat, Pakistan",
  },
  hours: ["Mon - Sat: 9:00 AM - 6:00 PM", "Sunday: 10:00 AM - 4:00 PM"],
  // Date shown on the Terms & Conditions and Privacy Policy pages.
  legalLastUpdated: "December 12, 2026",
};

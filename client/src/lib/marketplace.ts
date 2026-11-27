export const categories = [
  "Carpenter", "Plumber", "Electrician", "House Cleaning", "Barber", "Tutor", "Driver", "Cook", "Nanny", "Gardener",
  "Welder", "Mason", "AC Technician", "Laundry", "Painter", "Roofer", "Pest Control", "Appliance Repair", "Locksmith", "Moving Help",
  "Tile Setter", "Glazier", "CCTV Installer", "Computer Repair", "Phone Repair", "Tailor", "Makeup Artist", "Hair Stylist", "Massage Therapist", "Personal Trainer",
  "Yoga Instructor", "Pet Groomer", "Pet Sitter", "Event Planner", "Photographer", "Videographer", "Caterer", "Baker", "DJ", "Event Host",
  "Delivery Rider", "Car Wash", "Mechanic", "Auto Electrician", "Nurse", "Caregiver", "Midwife", "Language Tutor", "Math Tutor", "House Sitter",
] as const;

export type Role = "user" | "merchant" | "admin";
export type BookingStatus = "Booking" | "On the way" | "Working" | "Completed" | "Denied";
export type Provider = {
  id: string; name: string; category: string; image: string; gallery: string[]; rate: number; unit: "hour" | "visit";
  rating: number; reviews: number; available: boolean; verified: boolean; location: string; about: string; working: string;
  jobs: number; years: number; onTime: number; services: { name: string; price: number }[];
};
export type Booking = {
  id: string; providerId: string; providerName: string; category: string; service: string; date: string; time: string;
  address: string; notes: string; status: BookingStatus; serviceCharge: number; platformFee: number; tax: number; total: number;
  payment: string; customer: string; createdAt: string;
};
export type DemoUser = { role: Role; name: string; phone?: string; hasProfile?: boolean };

export const portraits = {
  cleaner: "/manus-storage/async-images/jMizqPCvoYGiOmmgB0Abz9/image-1.webp",
  handyman: "/manus-storage/async-images/jMizqPCvoYGiOmmgB0Abz9/image-2.webp",
  barber: "/manus-storage/async-images/jMizqPCvoYGiOmmgB0Abz9/image-3.webp",
};

export const initialProviders: Provider[] = [
  { id: "p1", name: "Green Care Services", category: "House Cleaning", image: portraits.cleaner, gallery: [portraits.cleaner, "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=80"], rate: 380, unit: "hour", rating: 4.9, reviews: 1100, available: true, verified: true, location: "Makati City · 2.4 km", about: "Thoughtful home cleaning from a trusted local team. We bring care, consistency, and a fresh start to every room.", working: "Deep cleaning · Regular home cleaning · Move-in / move-out", jobs: 1284, years: 6, onTime: 98, services: [{ name: "Standard home cleaning", price: 380 }, { name: "Deep clean (per room)", price: 650 }, { name: "Move-in / move-out", price: 1200 }] },
  { id: "p2", name: "Happy Helpers PH", category: "Plumber", image: portraits.handyman, gallery: [portraits.handyman, "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=80"], rate: 420, unit: "visit", rating: 4.8, reviews: 860, available: true, verified: true, location: "Quezon City · 3.1 km", about: "Reliable repairs, straight answers, and friendly service. Our neighborhood pros arrive prepared and treat your home with respect.", working: "Leak repair · Faucet installation · Drain clearing · Basic electrical", jobs: 962, years: 8, onTime: 96, services: [{ name: "Plumbing inspection", price: 420 }, { name: "Leak repair", price: 680 }, { name: "Faucet installation", price: 850 }] },
  { id: "p3", name: "Marco's Home Works", category: "Electrician", image: portraits.handyman, gallery: [portraits.handyman, "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80"], rate: 500, unit: "hour", rating: 4.9, reviews: 526, available: true, verified: true, location: "Pasig City · 4.8 km", about: "Licensed home electrical specialist for safe, tidy repairs and installations, from switches to lighting upgrades.", working: "Electrical diagnostics · Lighting · Switches · Safety checks", jobs: 741, years: 9, onTime: 99, services: [{ name: "Electrical check-up", price: 500 }, { name: "Lighting installation", price: 780 }] },
  { id: "p4", name: "Fresh Fade Studio", category: "Barber", image: portraits.barber, gallery: [portraits.barber, "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80"], rate: 350, unit: "visit", rating: 4.9, reviews: 418, available: false, verified: true, location: "Mandaluyong · 1.7 km", about: "Your neighborhood barber for sharp, confident cuts. Home visits by appointment across the city.", working: "Classic cuts · Fades · Beard trim · Home visits", jobs: 512, years: 5, onTime: 97, services: [{ name: "Classic haircut", price: 350 }, { name: "Cut + beard trim", price: 520 }] },
  { id: "p5", name: "Liza's Learning Corner", category: "Tutor", image: portraits.cleaner, gallery: [portraits.cleaner], rate: 550, unit: "hour", rating: 5.0, reviews: 203, available: true, verified: true, location: "Taguig · 5.2 km", about: "Patient, personalized lessons for growing minds, with clear progress updates for families.", working: "Elementary math · Reading support · Homework help", jobs: 309, years: 7, onTime: 99, services: [{ name: "One-on-one tutoring", price: 550 }, { name: "Small group session", price: 400 }] },
  { id: "p6", name: "Bayan Garden Co.", category: "Gardener", image: portraits.handyman, gallery: [portraits.handyman], rate: 480, unit: "hour", rating: 4.7, reviews: 176, available: true, verified: false, location: "Pasay · 6.0 km", about: "Friendly garden care for balconies, backyards, and small urban spaces.", working: "Pruning · Plant care · Garden clean-up · Potting", jobs: 284, years: 4, onTime: 95, services: [{ name: "Garden maintenance", price: 480 }, { name: "Planting session", price: 620 }] },
];

export const initialBookings: Booking[] = [
  { id: "KXR-24871", providerId: "p1", providerName: "Green Care Services", category: "House Cleaning", service: "Standard home cleaning", date: "2026-11-29", time: "9:00 AM", address: "123 Sampaguita St, Makati City", notes: "Please call when you're downstairs.", status: "On the way", serviceCharge: 760, platformFee: 38, tax: 91, total: 889, payment: "GCash", customer: "Mika Santos", createdAt: new Date().toISOString() },
];

export const roleLabels: Record<Role, string> = { user: "Customer", merchant: "Merchant / Pro", admin: "Admin" };
export const demoPasswords: Record<Role, string> = { user: "user123", merchant: "demo123", admin: "admin123" };

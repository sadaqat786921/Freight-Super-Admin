/* Phase 2 mock data — Spain–EU freight network */

export type CustomerStatus = "Invited" | "Verifying" | "Active" | "On Hold"
export type Check = "Passed" | "Needs Review" | "Failed" | "Not Started"

export interface Customer {
  id: string
  company: string
  location: string
  country: string
  industry: string
  status: CustomerStatus
  kyb: Check
  kyc: Check
  contact: string
  role: string
  email: string
  phone: string
  taxId: string
  address: string
  owner: string
  since: string
  wonOn: string
  dealValue: string
  categories: string[]
  deliveries: number
  active: number
  onTime: number
  balance: string
  users: { name: string; email: string; role: string; status: string; last: string }[]
}

export const customers: Customer[] = [
  {
    id: "c1", company: "Iberia Pharma Labs", location: "Barcelona, Spain", country: "Spain", industry: "Pharmaceuticals",
    status: "Active", kyb: "Passed", kyc: "Passed", contact: "Laura Méndez", role: "Logistics Manager",
    email: "l.mendez@iberiapharma.es", phone: "+34 932 118 400", taxId: "ESB65432109",
    address: "Carrer de la Indústria 88, 08025 Barcelona", owner: "Albert Flores", since: "14 Oct 2026",
    wonOn: "12 Oct 2026", dealValue: "€84,000 / year", categories: ["Pharma", "Medical devices"],
    deliveries: 38, active: 3, onTime: 97, balance: "€4,860",
    users: [
      { name: "Laura Méndez", email: "l.mendez@iberiapharma.es", role: "Account owner", status: "Active", last: "Today, 09:12" },
      { name: "Jordi Puig", email: "j.puig@iberiapharma.es", role: "Booker", status: "Active", last: "Yesterday" },
      { name: "Ana Ferrer", email: "a.ferrer@iberiapharma.es", role: "Finance (invoices only)", status: "Invited", last: "—" },
    ],
  },
  {
    id: "c2", company: "Costa Beauty S.L.", location: "Valencia, Spain", country: "Spain", industry: "Cosmetics",
    status: "Verifying", kyb: "Passed", kyc: "Needs Review", contact: "Marta Gil", role: "Supply Chain Lead",
    email: "marta.gil@costabeauty.es", phone: "+34 961 220 314", taxId: "ESB46871230",
    address: "Avinguda del Port 41, 46023 Valencia", owner: "Maria Santos", since: "24 Nov 2026",
    wonOn: "21 Nov 2026", dealValue: "€36,000 / year", categories: ["Cosmetics"],
    deliveries: 0, active: 0, onTime: 0, balance: "€0",
    users: [{ name: "Marta Gil", email: "marta.gil@costabeauty.es", role: "Account owner", status: "Active", last: "Today, 08:40" }],
  },
  {
    id: "c3", company: "Valencia Fresh Foods", location: "Valencia, Spain", country: "Spain", industry: "Food & Beverage",
    status: "Active", kyb: "Passed", kyc: "Passed", contact: "Pablo Ortega", role: "Export Manager",
    email: "p.ortega@vffoods.es", phone: "+34 963 445 120", taxId: "ESA46112233",
    address: "Polígono Fuente del Jarro, 46988 Paterna", owner: "James Okafor", since: "02 Sep 2026",
    wonOn: "29 Aug 2026", dealValue: "€120,000 / year", categories: ["Food (chilled)", "Food (dry)"],
    deliveries: 112, active: 5, onTime: 93, balance: "€12,410",
    users: [
      { name: "Pablo Ortega", email: "p.ortega@vffoods.es", role: "Account owner", status: "Active", last: "Today, 10:02" },
      { name: "Lucía Navarro", email: "l.navarro@vffoods.es", role: "Booker", status: "Active", last: "Today, 07:55" },
    ],
  },
  {
    id: "c4", company: "Navarra Auto Parts", location: "Pamplona, Spain", country: "Spain", industry: "Automotive",
    status: "Invited", kyb: "Not Started", kyc: "Not Started", contact: "Iñaki Zubiri", role: "Procurement Director",
    email: "i.zubiri@navarraparts.es", phone: "+34 948 300 210", taxId: "—",
    address: "—", owner: "Albert Flores", since: "—", wonOn: "28 Nov 2026", dealValue: "€58,000 / year",
    categories: ["Auto parts"], deliveries: 0, active: 0, onTime: 0, balance: "€0", users: [],
  },
  {
    id: "c5", company: "Rioja Wines Export", location: "Logroño, Spain", country: "Spain", industry: "Wine & Spirits",
    status: "On Hold", kyb: "Failed", kyc: "Passed", contact: "Carmen Ruiz", role: "Owner",
    email: "carmen@riojawinesexport.es", phone: "+34 941 220 990", taxId: "ESB26554411",
    address: "Calle Bodegas 12, 26006 Logroño", owner: "Maria Santos", since: "18 Nov 2026",
    wonOn: "15 Nov 2026", dealValue: "€22,000 / year", categories: ["Alcohol (excise)"],
    deliveries: 0, active: 0, onTime: 0, balance: "€0",
    users: [{ name: "Carmen Ruiz", email: "carmen@riojawinesexport.es", role: "Account owner", status: "Active", last: "3 days ago" }],
  },
  {
    id: "c6", company: "Barcelona Tech Distribution", location: "Barcelona, Spain", country: "Spain", industry: "Electronics",
    status: "Active", kyb: "Passed", kyc: "Passed", contact: "Sergi Vidal", role: "Operations Manager",
    email: "s.vidal@bcntech.es", phone: "+34 934 556 777", taxId: "ESB08776655",
    address: "Carrer de Pallars 190, 08005 Barcelona", owner: "James Okafor", since: "21 Sep 2026",
    wonOn: "18 Sep 2026", dealValue: "€66,000 / year", categories: ["Electronics", "Lithium batteries"],
    deliveries: 54, active: 2, onTime: 95, balance: "€3,120",
    users: [{ name: "Sergi Vidal", email: "s.vidal@bcntech.es", role: "Account owner", status: "Active", last: "Today, 11:20" }],
  },
  {
    id: "c7", company: "Andalucía Olive Co.", location: "Seville, Spain", country: "Spain", industry: "Food & Beverage",
    status: "Active", kyb: "Passed", kyc: "Passed", contact: "Rocío Molina", role: "Logistics Coordinator",
    email: "r.molina@andaluciaolive.es", phone: "+34 954 100 222", taxId: "ESB41223344",
    address: "Ctra. de Carmona km 4, 41020 Sevilla", owner: "Albert Flores", since: "05 Oct 2026",
    wonOn: "01 Oct 2026", dealValue: "€48,000 / year", categories: ["Food (dry)"],
    deliveries: 27, active: 1, onTime: 96, balance: "€0",
    users: [{ name: "Rocío Molina", email: "r.molina@andaluciaolive.es", role: "Account owner", status: "Active", last: "Yesterday" }],
  },
]

/* ---------- Carriers ---------- */
export type CarrierStatus = "Invited" | "Verifying" | "Active" | "Paused" | "Inactive"
export interface Van { plate: string; type: string; capacity: string; papers: string; branded: boolean; status: string }
/** Drivers are invited for one trip at a time. Each van has its own driver login.
 *  When the van is booked, the carrier invites any free driver by email or chat link.
 *  The driver logs in, picks the app language, does the trip, collects signature and photo,
 *  and is logged out automatically when the delivery is done. Next trip = new invite. */
export type DriverAccess = "On a trip" | "Invite sent" | "Logged out"
export interface Driver {
  name: string
  email: string
  phone: string
  language: string
  licence: string
  van: string      // van whose driver login they use (current or last trip)
  trip: string     // current or last trip reference
  trips: number    // trips done for this carrier
  status: DriverAccess
  lastSeen: string
}
export interface Carrier {
  id: string
  company: string
  location: string
  area: string[]
  status: CarrierStatus
  kyb: Check
  kyc: Check
  licenceExpiry: string
  insuranceExpiry: string
  owner: string
  ownerEmail: string
  dispatcher?: string
  score: number
  onTime: number
  accept: number
  problems: number
  rating: number
  deliveries: number
  onboardedOn: string
  partner: boolean
  vans: Van[]
  drivers: Driver[]
  owed: string
}

export const carriers: Carrier[] = [
  {
    id: "k1", company: "Iberia Express Cargo", location: "Madrid, Spain", area: ["Spain", "France", "Germany"],
    status: "Active", kyb: "Passed", kyc: "Passed", licenceExpiry: "14 Mar 2028", insuranceExpiry: "30 Jun 2027",
    owner: "Lucía Navarro", ownerEmail: "lucia@iberiaexpress.es", dispatcher: "Raúl Campos", score: 94, onTime: 96,
    accept: 91, problems: 2, rating: 4.8, deliveries: 146, onboardedOn: "11 Sep 2026", partner: true, owed: "€6,240",
    vans: [
      { plate: "4821 KLM", type: "Light Commercial", capacity: "3.5 t", papers: "Valid", branded: true, status: "Waiting for a driver" },
      { plate: "7310 HJP", type: "Refrigerated van", capacity: "3.5 t · 2–8 °C", papers: "Valid", branded: true, status: "Available" },
      { plate: "1209 GTR", type: "Van", capacity: "1.2 t", papers: "Expiring Soon", branded: false, status: "Available" },
    ],
    drivers: [
      { name: "Carlos Romero", email: "carlos.romero@gmail.com", phone: "+34 611 204 118", language: "Spanish", licence: "C1 · valid", van: "7310 HJP", trip: "EX-24081", trips: 6, status: "On a trip", lastSeen: "Now" },
      { name: "Andrei Popa", email: "andrei.popa@yahoo.com", phone: "+34 622 900 413", language: "Romanian", licence: "C1 · valid", van: "4821 KLM", trip: "EX-24078", trips: 3, status: "Logged out", lastSeen: "Fri 14:02" },
      { name: "Hugo Martín", email: "hugo.martin@outlook.es", phone: "+34 633 118 002", language: "Spanish", licence: "B · valid", van: "1209 GTR", trip: "EX-23977", trips: 1, status: "Logged out", lastSeen: "24 Nov" },
    ],
  },
  {
    id: "k2", company: "TransEuropa Logistics", location: "Barcelona, Spain", area: ["Spain", "France", "Italy"],
    status: "Active", kyb: "Passed", kyc: "Passed", licenceExpiry: "02 Feb 2027", insuranceExpiry: "15 Dec 2026",
    owner: "Marc Vidal", ownerEmail: "marc@transeuropa.es", dispatcher: "Núria Soler", score: 88, onTime: 92,
    accept: 86, problems: 4, rating: 4.6, deliveries: 98, onboardedOn: "28 Sep 2026", partner: false, owed: "€3,980",
    vans: [
      { plate: "5590 MZX", type: "Light Commercial", capacity: "3.5 t", papers: "Valid", branded: false, status: "Available" },
      { plate: "8844 LKD", type: "Box truck", capacity: "7.5 t", papers: "Valid", branded: false, status: "On the Road" },
    ],
    drivers: [
      { name: "Pau Serra", email: "pau.serra@gmail.com", phone: "+34 644 551 002", language: "Catalan", licence: "C · valid", van: "8844 LKD", trip: "EX-24082", trips: 4, status: "On a trip", lastSeen: "Now" },
      { name: "Giulia Conti", email: "giulia.conti@libero.it", phone: "+39 340 118 2201", language: "Italian", licence: "C1 · valid", van: "8844 LKD", trip: "EX-23990", trips: 1, status: "Logged out", lastSeen: "26 Nov" },
    ],
  },
  {
    id: "k3", company: "Danube Fleet SRL", location: "Bucharest, Romania", area: ["Romania", "Germany", "Italy"],
    status: "Verifying", kyb: "Passed", kyc: "Needs Review", licenceExpiry: "20 Aug 2027", insuranceExpiry: "01 Jan 2027",
    owner: "Andrei Popescu", ownerEmail: "andrei@danubefleet.ro", score: 0, onTime: 0, accept: 0, problems: 0,
    rating: 0, deliveries: 0, onboardedOn: "25 Nov 2026", partner: false, owed: "€0",
    vans: [{ plate: "B 204 DFL", type: "Light Commercial", capacity: "3.5 t", papers: "Valid", branded: false, status: "Available" }],
    drivers: [],
  },
  {
    id: "k4", company: "RhineRoad Transport", location: "Cologne, Germany", area: ["Germany", "France", "Italy"],
    status: "Invited", kyb: "Not Started", kyc: "Not Started", licenceExpiry: "—", insuranceExpiry: "—",
    owner: "Jonas Weber", ownerEmail: "jonas@rhineroad.de", score: 0, onTime: 0, accept: 0, problems: 0,
    rating: 0, deliveries: 0, onboardedOn: "29 Nov 2026", partner: false, owed: "€0", vans: [], drivers: [],
  },
  {
    id: "k5", company: "Pyrenees Freight", location: "Zaragoza, Spain", area: ["Spain", "France"],
    status: "Paused", kyb: "Passed", kyc: "Passed", licenceExpiry: "11 Jan 2028", insuranceExpiry: "28 Nov 2026",
    owner: "Elena Sanz", ownerEmail: "elena@pyreneesfreight.es", score: 71, onTime: 81, accept: 74, problems: 9,
    rating: 4.1, deliveries: 63, onboardedOn: "02 Oct 2026", partner: false, owed: "€1,150",
    vans: [{ plate: "3321 BCX", type: "Van", capacity: "1.5 t", papers: "Expired", branded: false, status: "Blocked" }],
    drivers: [{ name: "Diego Lara", email: "diego.lara@gmail.com", phone: "+34 655 777 120", language: "Spanish", licence: "B · valid", van: "3321 BCX", trip: "EX-23950", trips: 2, status: "Logged out", lastSeen: "21 Nov" }],
  },
  {
    id: "k6", company: "Lyon Rapide Transport", location: "Lyon, France", area: ["France", "Spain", "Italy"],
    status: "Active", kyb: "Passed", kyc: "Passed", licenceExpiry: "09 Sep 2027", insuranceExpiry: "31 Mar 2027",
    owner: "Claire Dubois", ownerEmail: "claire@lyonrapide.fr", dispatcher: "Hugo Blanc", score: 90, onTime: 94,
    accept: 89, problems: 3, rating: 4.7, deliveries: 77, onboardedOn: "19 Sep 2026", partner: true, owed: "€2,730",
    vans: [{ plate: "GH-412-PL", type: "Refrigerated van", capacity: "3.5 t · 2–8 °C", papers: "Valid", branded: true, status: "On the Road" }],
    drivers: [
      { name: "Luc Martin", email: "luc.martin@orange.fr", phone: "+33 6 12 44 90 01", language: "French", licence: "C1 · valid", van: "GH-412-PL", trip: "EX-24085", trips: 3, status: "On a trip", lastSeen: "10:18" },
    ],
  },
]

/* ---------- Deliveries ---------- */
export type DeliveryStatus = "New Request" | "Waiting for Carrier" | "Assigned" | "On the Road" | "Delivered" | "Problem"
export interface Delivery {
  id: string
  ref: string
  customerId: string
  customer: string
  from: string
  to: string
  pickup: string
  eta: string
  goods: string
  category: string
  weight: string
  status: DeliveryStatus
  carrier?: string
  driver?: string
  van?: string
  price: string
  docs: { name: string; status: string; note?: string }[]
  risk?: string
  progress: number
  /** Customer rates the carrier company for the delivery (not the driver). */
  rating?: { stars: number; text: string; by: string }
}

export const deliveries: Delivery[] = [
  {
    id: "d1", ref: "EX-24081", customerId: "c1", customer: "Iberia Pharma Labs", from: "Barcelona, ES", to: "Lyon, FR",
    pickup: "Today 08:00", eta: "Today 16:05", goods: "Vaccines in insulated boxes, 12 pallets", category: "Pharma (2–8 °C)",
    weight: "1,850 kg", status: "On the Road", carrier: "Iberia Express Cargo", driver: "Carlos Romero", van: "7310 HJP",
    price: "€1,420", progress: 62, risk: "At Risk",
    docs: [
      { name: "GDP certificate", status: "Passed" },
      { name: "Temperature log template", status: "Passed" },
      { name: "Commercial invoice", status: "Passed" },
      { name: "Safety data sheet", status: "Passed" },
    ],
  },
  {
    id: "d2", ref: "EX-24082", customerId: "c3", customer: "Valencia Fresh Foods", from: "Valencia, ES", to: "Milan, IT",
    pickup: "Today 06:30", eta: "Tomorrow 10:00", goods: "Fresh citrus, 18 pallets", category: "Food (chilled)",
    weight: "9,200 kg", status: "On the Road", carrier: "TransEuropa Logistics", driver: "Pau Serra", van: "8844 LKD",
    price: "€2,980", progress: 35,
    docs: [
      { name: "Health certificate", status: "Passed" },
      { name: "Phytosanitary certificate", status: "Passed" },
      { name: "CMR waybill", status: "Passed" },
    ],
  },
  {
    id: "d3", ref: "EX-24083", customerId: "c6", customer: "Barcelona Tech Distribution", from: "Barcelona, ES", to: "Munich, DE",
    pickup: "Tomorrow 09:00", eta: "Wed 14:00", goods: "Laptops with lithium batteries, 6 pallets", category: "Electronics · Lithium batteries",
    weight: "1,100 kg", status: "Waiting for Carrier", price: "€1,960", progress: 0,
    docs: [
      { name: "Commercial invoice", status: "Passed" },
      { name: "Lithium battery declaration (UN3481)", status: "Passed" },
      { name: "Packing list", status: "Passed" },
    ],
  },
  {
    id: "d4", ref: "EX-24084", customerId: "c7", customer: "Andalucía Olive Co.", from: "Seville, ES", to: "Paris, FR",
    pickup: "Wed 07:00", eta: "Thu 16:00", goods: "Olive oil tins, 10 pallets", category: "Food (dry)", weight: "6,400 kg",
    status: "New Request", price: "€2,310", progress: 0,
    docs: [
      { name: "Commercial invoice", status: "Passed" },
      { name: "Health certificate", status: "Failed", note: "Expired on 20 Nov 2026 — customer asked to upload a new one" },
    ],
  },
  {
    id: "d5", ref: "EX-24078", customerId: "c1", customer: "Iberia Pharma Labs", from: "Barcelona, ES", to: "Madrid, ES",
    pickup: "Fri 08:00", eta: "Fri 14:10", goods: "Medical devices, 4 pallets", category: "Medical devices", weight: "620 kg",
    status: "Delivered", carrier: "Iberia Express Cargo", driver: "Andrei Popa", van: "4821 KLM", price: "€640", progress: 100,
    rating: { stars: 4, text: "On time, but nobody called before arrival.", by: "Laura Méndez" },
    docs: [{ name: "Commercial invoice", status: "Passed" }, { name: "CE declaration", status: "Passed" }],
  },
  {
    id: "d6", ref: "EX-24085", customerId: "c3", customer: "Valencia Fresh Foods", from: "Valencia, ES", to: "Toulouse, FR",
    pickup: "Today 05:00", eta: "Today 13:30", goods: "Strawberries, 8 pallets", category: "Food (chilled)", weight: "3,900 kg",
    status: "Problem", carrier: "Lyon Rapide Transport", driver: "Luc Martin", van: "GH-412-PL", price: "€1,280", progress: 48,
    risk: "High",
    docs: [{ name: "Health certificate", status: "Passed" }, { name: "CMR waybill", status: "Passed" }],
  },
  {
    id: "d7", ref: "EX-24086", customerId: "c6", customer: "Barcelona Tech Distribution", from: "Barcelona, ES", to: "Lyon, FR",
    pickup: "Today 13:00", eta: "Today 20:30", goods: "Monitors, 4 pallets", category: "Electronics", weight: "700 kg",
    status: "Assigned", carrier: "Iberia Express Cargo", van: "4821 KLM", price: "€880", progress: 5,
    docs: [{ name: "Commercial invoice", status: "Passed" }, { name: "Packing list", status: "Passed" }],
  },
  {
    id: "d9", ref: "EX-24011", customerId: "c7", customer: "Andalucía Olive Co.", from: "Seville, ES", to: "Lyon, FR",
    pickup: "Wed 26 Nov 06:00", eta: "Thu 27 Nov 11:20", goods: "Olive oil tins, 9 pallets", category: "Food (dry)", weight: "5,800 kg",
    status: "Delivered", carrier: "Lyon Rapide Transport", driver: "Luc Martin", van: "GH-412-PL", price: "€2,150", progress: 100,
    rating: { stars: 5, text: "Very professional company. Everything arrived in perfect condition.", by: "Rocío Molina" },
    docs: [{ name: "Health certificate", status: "Passed" }, { name: "Commercial invoice", status: "Passed" }],
  },
  {
    id: "d10", ref: "EX-23990", customerId: "c3", customer: "Valencia Fresh Foods", from: "Valencia, ES", to: "Milan, IT",
    pickup: "Tue 25 Nov 05:30", eta: "Wed 26 Nov 09:40", goods: "Oranges, 11 pallets", category: "Food (chilled)", weight: "8,100 kg",
    status: "Delivered", carrier: "TransEuropa Logistics", driver: "Giulia Conti", van: "8844 LKD", price: "€2,690", progress: 100,
    rating: { stars: 4, text: "Good delivery, a little late because of traffic.", by: "Pablo Ortega" },
    docs: [{ name: "Health certificate", status: "Passed" }, { name: "Phytosanitary certificate (fruit & veg)", status: "Passed" }, { name: "CMR waybill", status: "Passed" }],
  },
  {
    id: "d11", ref: "EX-23977", customerId: "c6", customer: "Barcelona Tech Distribution", from: "Barcelona, ES", to: "Toulouse, FR",
    pickup: "Mon 24 Nov 09:00", eta: "Mon 24 Nov 15:05", goods: "Tablets, 5 pallets", category: "Electronics · Lithium batteries", weight: "900 kg",
    status: "Delivered", carrier: "Iberia Express Cargo", driver: "Hugo Martín", van: "1209 GTR", price: "€1,520", progress: 100,
    rating: { stars: 5, text: "On time and very careful with the boxes.", by: "Sergi Vidal" },
    docs: [{ name: "Lithium battery declaration (UN3481)", status: "Passed" }, { name: "Commercial invoice", status: "Passed" }, { name: "Packing list", status: "Passed" }],
  },
  {
    id: "d12", ref: "EX-23950", customerId: "c3", customer: "Valencia Fresh Foods", from: "Valencia, ES", to: "Zaragoza, ES",
    pickup: "Fri 21 Nov 07:00", eta: "Fri 21 Nov 11:30", goods: "Lettuce, 6 pallets", category: "Food (chilled)", weight: "2,400 kg",
    status: "Delivered", carrier: "Pyrenees Freight", driver: "Diego Lara", van: "3321 BCX", price: "€1,320", progress: 100,
    rating: { stars: 3, text: "Arrived, but the van was not cold enough at the start.", by: "Lucía Navarro" },
    docs: [{ name: "Health certificate", status: "Passed" }, { name: "Phytosanitary certificate (fruit & veg)", status: "Passed" }, { name: "CMR waybill", status: "Passed" }],
  },
]

/* ---------- AI carrier suggestions ---------- */
export const carrierSuggestions = [
  { carrier: "Iberia Express Cargo", score: 94, eta: "Pickup on time", price: "€1,690", reasons: ["Van free 6 km from pickup", "96% on-time on this route", "Van cleared for lithium batteries"], confidence: 92 },
  { carrier: "Lyon Rapide Transport", score: 90, eta: "Pickup +20 min", price: "€1,740", reasons: ["Return trip to Lyon planned", "Branding Partner", "Strong ratings (4.7)"], confidence: 84 },
  { carrier: "TransEuropa Logistics", score: 88, eta: "Pickup on time", price: "€1,810", reasons: ["Covers Spain–Germany", "Insurance expires in 15 days"], confidence: 71 },
]

/* ---------- Transport Room ---------- */
export const roomMessages = [
  { who: "AI Helper", role: "ai", time: "08:02", text: "Delivery EX-24081 started. Carlos Romero is on the way to pickup. Arrival at Lyon expected 15:40." },
  { who: "Carlos Romero", role: "driver", time: "08:41", text: "Recogida hecha, 12 palés, temperatura 4 °C.", translated: "Pickup done, 12 pallets, temperature 4 °C." },
  { who: "Laura Méndez", role: "customer", time: "09:05", text: "Thanks. Please call the Lyon warehouse 30 minutes before arrival." },
  { who: "Raúl Campos", role: "carrier", time: "09:07", text: "Noted, Carlos will call ahead." },
  { who: "AI Helper", role: "ai", time: "12:18", text: "Heavy traffic near Perpignan. New arrival time 16:05 (+25 min). Suggested update for the customer is waiting for approval." },
  { who: "Albert Flores", role: "team", time: "12:20", text: "Approved the update. Laura, the new arrival time is 16:05." },
]

/* ---------- Alerts ---------- */
export const alerts = [
  { id: "a1", level: "High", title: "Van stopped for 42 minutes", delivery: "EX-24085", customer: "Valencia Fresh Foods", evidence: "GPS shows no movement near Narbonne since 10:18. Driver not answering messages.", suggestion: "Call the driver. If no answer in 10 min, the AI suggests backup van from Lyon Rapide (35 km away).", time: "10:42", status: "Open" },
  { id: "a2", level: "Medium", title: "Arrival time slipping +25 min", delivery: "EX-24081", customer: "Iberia Pharma Labs", evidence: "Heavy traffic near Perpignan. Temperature is fine (4 °C).", suggestion: "Approve the customer update written by the AI.", time: "12:18", status: "Open" },
  { id: "a3", level: "Medium", title: "No carrier accepted yet", delivery: "EX-24083", customer: "Barcelona Tech Distribution", evidence: "Offer sent to TransEuropa 2 h ago. Pickup is tomorrow 09:00.", suggestion: "Send the offer to the next carrier in the AI ranking.", time: "11:05", status: "Open" },
  { id: "a4", level: "Low", title: "Insurance expires in 15 days", delivery: "—", customer: "TransEuropa Logistics", evidence: "Insurance policy ends 15 Dec 2026.", suggestion: "Remind the carrier to upload the new policy.", time: "09:00", status: "Open" },
  { id: "a5", level: "Low", title: "No driver invited for the trip yet", delivery: "EX-24086", customer: "Barcelona Tech Distribution", evidence: "Pickup at 13:00. Van 4821 KLM is booked, but Iberia Express Cargo has not invited a driver yet.", suggestion: "The AI reminded the carrier. If no driver logs in by 12:00, the EXTRIA team can invite one.", time: "09:45", status: "Open" },
]

/* ---------- Calls ---------- */
export const calls = [
  { id: "p1", who: "Laura Méndez", org: "Iberia Pharma Labs", dir: "Incoming", topic: "Where is my delivery?", delivery: "EX-24081", length: "1:48", outcome: "Answered by AI", time: "09:32", summary: "Customer asked for the arrival time. AI gave 15:40 and promised an update if it changes.", lang: "English" },
  { id: "p2", who: "Carlos Romero", org: "Iberia Express Cargo", dir: "Outgoing", topic: "Pickup confirmation", delivery: "EX-24081", length: "0:52", outcome: "Answered by AI", time: "08:35", summary: "AI confirmed the driver was at the pickup gate. Driver confirmed 12 pallets.", lang: "Spanish" },
  { id: "p3", who: "Luc Martin", org: "Lyon Rapide Transport", dir: "Outgoing", topic: "Van stopped", delivery: "EX-24085", length: "0:00", outcome: "No answer", time: "10:45", summary: "Driver did not answer. Alert escalated to the dispatcher.", lang: "French" },
  { id: "p4", who: "Pablo Ortega", org: "Valencia Fresh Foods", dir: "Incoming", topic: "Wants to change delivery address", delivery: "EX-24082", length: "2:31", outcome: "Sent to a person", time: "11:10", summary: "Customer asked to change the drop-off address. AI cannot change addresses, so the call was sent to Support.", lang: "Spanish" },
]

/* ---------- Support tickets ---------- */
export const tickets = [
  { id: "t1", from: "Pablo Ortega", org: "Valencia Fresh Foods", type: "Customer", subject: "Change drop-off address for EX-24082", delivery: "EX-24082", waiting: "18 min", priority: "High", status: "Open", ai: "Customer wants the Milan drop-off moved to a second warehouse 12 km away. AI could not change the address because it changes the price." },
  { id: "t2", from: "Marc Vidal", org: "TransEuropa Logistics", type: "Carrier", subject: "Payout for EX-23990 still on hold", delivery: "EX-23990", waiting: "2 h", priority: "Medium", status: "Open", ai: "Carrier asks why the payout is on hold. Finance put it on hold because the signature on the proof of delivery is missing." },
  { id: "t3", from: "Marta Gil", org: "Costa Beauty S.L.", type: "Customer", subject: "ID check keeps failing", delivery: "—", waiting: "1 h", priority: "Medium", status: "Open", ai: "Customer says the selfie step fails on her phone. The ID-check tool returned 'Needs Review' twice." },
  { id: "t4", from: "Sergi Vidal", org: "Barcelona Tech Distribution", type: "Customer", subject: "Invoice copy for October", delivery: "—", waiting: "—", priority: "Low", status: "Resolved", ai: "AI sent the October invoice PDF. Customer confirmed." },
]

/* ---------- Payments ---------- */
export const payouts = [
  { id: "y1", carrier: "Iberia Express Cargo", delivery: "EX-24078", customer: "Iberia Pharma Labs", amount: "€560", proof: true, invoice: true, status: "Ready to Approve", date: "Delivered Fri" },
  { id: "y2", carrier: "TransEuropa Logistics", delivery: "EX-23990", customer: "Valencia Fresh Foods", amount: "€2,410", proof: false, invoice: true, status: "On Hold", date: "Delivered 26 Nov", reason: "Signature missing on proof of delivery" },
  { id: "y3", carrier: "Lyon Rapide Transport", delivery: "EX-24011", customer: "Andalucía Olive Co.", amount: "€1,890", proof: true, invoice: true, status: "Ready to Approve", date: "Delivered 27 Nov" },
  { id: "y4", carrier: "Iberia Express Cargo", delivery: "EX-23977", customer: "Barcelona Tech Distribution", amount: "€1,330", proof: true, invoice: true, status: "Paid", date: "Paid 28 Nov" },
  { id: "y5", carrier: "Pyrenees Freight", delivery: "EX-23950", customer: "Valencia Fresh Foods", amount: "€1,150", proof: true, invoice: true, status: "Failed", date: "Tried 29 Nov", reason: "Bank rejected: account number not valid" },
]
export const invoices = [
  { id: "i1", no: "INV-2026-1184", party: "Iberia Pharma Labs", kind: "Customer", amount: "€4,860", due: "10 Dec 2026", status: "Sent" },
  { id: "i2", no: "INV-2026-1171", party: "Valencia Fresh Foods", kind: "Customer", amount: "€12,410", due: "25 Nov 2026", status: "Overdue" },
  { id: "i3", no: "TE-0931", party: "TransEuropa Logistics", kind: "Carrier", amount: "€2,410", due: "30 Nov 2026", status: "On Hold" },
  { id: "i4", no: "IEC-1120", party: "Iberia Express Cargo", kind: "Carrier", amount: "€560", due: "05 Dec 2026", status: "Pending" },
  { id: "i5", no: "INV-2026-1160", party: "Barcelona Tech Distribution", kind: "Customer", amount: "€3,120", due: "01 Dec 2026", status: "Paid" },
]
export const bonuses = [
  { carrier: "Iberia Express Cargo", vans: 2, km: 18420, rate: "€0.04 / km", bonus: "€736.80", month: "November 2026", status: "Ready to Approve" },
  { carrier: "Lyon Rapide Transport", vans: 1, km: 9310, rate: "€0.04 / km", bonus: "€372.40", month: "November 2026", status: "Ready to Approve" },
  { carrier: "Iberia Express Cargo", vans: 2, km: 17105, rate: "€0.04 / km", bonus: "€684.20", month: "October 2026", status: "Paid" },
]

/* ---------- Today ---------- */
export const todayTiles = [
  { label: "Deliveries on the road", value: 14, sub: "2 at risk of being late", color: "var(--color-shade-d97706)", go: "/deliveries" },
  { label: "Open alerts", value: 4, sub: "1 high priority", color: "var(--color-danger)", go: "/alerts" },
  { label: "Waiting for a carrier", value: 3, sub: "1 pickup tomorrow", color: "var(--color-shade-d97706)", go: "/deliveries" },
  { label: "Payouts to approve", value: 2, sub: "€2,450 in total", color: "var(--color-brand)", go: "/payments" },
]
export const attention = [
  { kind: "Alert", text: "Van stopped for 42 minutes near Narbonne", meta: "EX-24085 · Valencia Fresh Foods", level: "High", go: "/alerts" },
  { kind: "Delivery", text: "No carrier accepted the laptops to Munich yet", meta: "EX-24083 · pickup tomorrow 09:00", level: "Medium", go: "/deliveries/d3" },
  { kind: "Delivery", text: "Health certificate expired — new request is blocked", meta: "EX-24084 · Andalucía Olive Co.", level: "Medium", go: "/deliveries/d4" },
  { kind: "Verification", text: "Costa Beauty S.L. selfie check needs review", meta: "Customer · ID-check tool", level: "Medium", go: "/customers/c2" },
  { kind: "Verification", text: "Danube Fleet SRL owner check needs review", meta: "Carrier · ID-check tool", level: "Medium", go: "/carriers/k3" },
  { kind: "Support", text: "Customer wants to change a drop-off address", meta: "Waiting 18 min · Valencia Fresh Foods", level: "High", go: "/support" },
  { kind: "Payment", text: "Payout failed: bank account not valid", meta: "Pyrenees Freight · €1,150", level: "Medium", go: "/payments" },
]

/* ---------- Required documents by goods category (AI) ---------- */
export const docRules: Record<string, string[]> = {
  "Pharma (2–8 °C)": ["GDP certificate", "Temperature log template", "Commercial invoice", "Safety data sheet"],
  Cosmetics: ["Cosmetic product safety report", "Safety data sheet (if flammable)", "Commercial invoice"],
  "Food (chilled)": ["Health certificate", "Phytosanitary certificate (fruit & veg)", "CMR waybill"],
  "Food (dry)": ["Health certificate", "Commercial invoice"],
  "Electronics · Lithium batteries": ["Lithium battery declaration (UN3481)", "Commercial invoice", "Packing list"],
  "Dangerous goods": ["ADR declaration", "Safety data sheet", "Driver ADR licence"],
}

/* ---------- Helpers for drivers, vans and live tracking ---------- */
export const slug = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

export function findDriver(id: string) {
  for (const c of carriers) {
    const d = c.drivers.find((x) => slug(x.name) === id)
    if (d) return { driver: d, carrier: c }
  }
  return null
}

export function findVan(id: string) {
  for (const c of carriers) {
    const v = c.vans.find((x) => slug(x.plate) === id)
    if (v) return { van: v, carrier: c }
  }
  return null
}

/** Customer ratings for a carrier company, with the driver who did each trip (carrier and admin see the driver; the customer only rates the company). */
export const ratingsFor = (company: string) =>
  deliveries.filter((d) => d.carrier === company && d.rating).map((d) => ({ ...d.rating!, ref: d.ref, id: d.id, driver: d.driver || "—", van: d.van || "—", customer: d.customer, when: d.eta }))

/** The driver currently logged in to a van's driver login, if any. */
export const driverOnVan = (c: Carrier, plate: string) => c.drivers.find((d) => d.van === plate && d.status !== "Logged out")

export const allDrivers = carriers.flatMap((c) => c.drivers.map((d) => ({ ...d, carrier: c.company, carrierId: c.id })))

export function trackState(d: Delivery): "ok" | "delay" | "problem" | "done" | "waiting" {
  if (d.status === "Delivered") return "done"
  if (d.status === "Problem") return "problem"
  if (d.status !== "On the Road") return "waiting"
  return d.risk ? "delay" : "ok"
}

/** Simple trip timeline per delivery for the tracking screens. */
export function tripStops(d: Delivery) {
  const from = d.from.split(",")[0]
  const to = d.to.split(",")[0]
  if (d.id === "d1")
    return [
      { time: "08:00", label: `Arrived at pickup · ${from}`, done: true },
      { time: "08:41", label: "Goods collected · 12 pallets · 4 °C", done: true },
      { time: "10:12", label: "Passed Girona", done: true },
      { time: "12:18", label: "Slow traffic near Perpignan (+25 min)", done: true, warn: true },
      { time: "13:40", label: "Next: Montpellier", done: false },
      { time: "16:05", label: `Arrival at ${to}`, done: false },
    ]
  if (d.status === "Problem")
    return [
      { time: "05:00", label: `Goods collected · ${from}`, done: true },
      { time: "07:58", label: "Van stopped near Narbonne", done: true, warn: true },
      { time: "now", label: "Driver not answering · team alerted", done: false, warn: true },
      { time: d.eta.replace(/^Today /, ""), label: `Planned arrival at ${to}`, done: false },
    ]
  if (d.status === "Delivered")
    return [
      { time: "08:00", label: `Goods collected · ${from}`, done: true },
      { time: "14:02", label: `Delivered at ${to} · signed by Jordi Puig`, done: true },
      { time: "14:03", label: "Driver logged out automatically · trip closed", done: true },
    ]
  return [
    { time: d.pickup.replace(/^Today /, ""), label: `Goods collected · ${from}`, done: d.progress > 5 },
    { time: "", label: "On the way", done: d.progress > 30 },
    { time: d.eta.replace(/^(Today|Tomorrow) /, ""), label: `Arrival at ${to}`, done: false },
  ]
}

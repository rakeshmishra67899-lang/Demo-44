import activa from "../assets/activa.webp";
import dio from "../assets/dio.webp";
import shine from "../assets/shine.webp";
import sp125 from "../assets/sp125.webp";
import unicorn from "../assets/unicorn.webp";
import hornet from "../assets/hornet.webp";

export const WA_NUMBER = "916389160649";
export const PHONE_DISPLAY = "63891 60643";
export const PHONE_TEL = "+916389160643";
export const WA_DISPLAY = "63891 60649";
export const EMAIL = "shuklahonda123@gmail.com";
export const INSTAGRAM_HANDLE = "@shuklahondaprayagraj";
export const INSTAGRAM_URL = "https://www.instagram.com/shuklahondaprayagraj/";
export const ADDRESS_LINES = ["46/11 C, Stanley Road", "ABACUS BAJAJ, Allahabad", "Uttar Pradesh 211002"];
export const ADDRESS_FULL = "46/11 C, Stanley Road, ABACUS BAJAJ, Allahabad, Uttar Pradesh 211002";
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  "Shukla Honda, " + ADDRESS_FULL,
)}`;

export const waLink = (message: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

export const MSG = {
  general:
    "Hello Shukla Honda Prayagraj! I visited your website and would like to know more about your Honda scooters and motorcycles.",
  testRide: "Hello Shukla Honda Prayagraj! I would like to book a test ride. Please share the available slots.",
  creator:
    "Hello Shukla Honda Prayagraj! I am a creator from Prayagraj and I would like to collaborate for your showroom launch.",
  service: "Hello Shukla Honda Prayagraj! I would like to know about service, genuine parts and booking a service slot.",
  model: (name: string) =>
    `Hello Shukla Honda Prayagraj! I am interested in the ${name}. Please share the price, EMI options and test ride details.`,
};

export type ModelType = "scooter" | "bike";

export interface HondaModel {
  id: string;
  name: string;
  type: ModelType;
  price: string;
  engine: string;
  gear: string;
  tag: string;
  img: string;
}

export const MODELS: HondaModel[] = [
  { id: "activa", name: "Honda Activa 110", type: "scooter", price: "₹ 82,000", engine: "109.51 cc", gear: "Automatic", tag: "Comfort King", img: activa },
  { id: "dio", name: "Honda Dio 125", type: "scooter", price: "₹ 96,000", engine: "123.92 cc", gear: "Automatic", tag: "Sporty Style", img: dio },
  { id: "shine", name: "Honda Shine 125", type: "bike", price: "₹ 85,000", engine: "123.94 cc", gear: "5-Speed", tag: "Daily Hero", img: shine },
  { id: "sp125", name: "Honda SP125", type: "bike", price: "₹ 92,000", engine: "123.94 cc", gear: "5-Speed", tag: "Sporty Commuter", img: sp125 },
  { id: "unicorn", name: "Honda Unicorn", type: "bike", price: "₹ 1,12,000", engine: "162.71 cc", gear: "5-Speed", tag: "Smooth Cruiser", img: unicorn },
  { id: "hornet", name: "Honda Hornet 2.0", type: "bike", price: "₹ 1,40,000", engine: "184.40 cc", gear: "6-Speed", tag: "Street Fighter", img: hornet },
];

export const NAV = [
  { label: "Home", id: "home" },
  { label: "Bikes", id: "bikes", filter: "bike" as const },
  { label: "Scooters", id: "bikes", filter: "scooter" as const },
  { label: "Service", id: "service" },
  { label: "Contact", id: "contact" },
];

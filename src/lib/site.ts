const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const whatsappMessage =
  "Hello Praveen Shoes, I would like to discuss a shoe upper manufacturing requirement.\n\nProduct type:\nMaterial:\nEstimated quantity:";

export const site = {
  name: "Praveen Shoes",
  url: configuredUrl.replace(/\/$/, ""),
  description:
    "Praveen Shoes specializes in shoe upper manufacturing in Ambur, Tamil Nadu. Contact us for quality shoe upper manufacturing and business enquiries.",
  phone: { display: "98948 35099", href: "tel:+919894835099", e164: "+919894835099" },
  email: "praveenpraveen09067@gmail.com",
  location: { city: "Ambur", region: "Tamil Nadu", country: "India", label: "Ambur, Tamil Nadu, India" },
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Ambur%2C%20Tamil%20Nadu%2C%20India",
  whatsappNumber: "919894835099",
  /**
   * The photographs are licensed placeholders. While this is true the gallery
   * says so. Set it to false once the factory's own photographs are in place.
   */
  imagesAreRepresentative: true,
} as const;

export function whatsappUrl(message: string = whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/process", label: "Process" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

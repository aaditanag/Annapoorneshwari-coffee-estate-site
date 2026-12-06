// TODO: replace placeholders with the client's real details.
export const config = {
  whatsappNumber: "910000000000", // TODO: country code + number, digits only
  instagram: "https://instagram.com/", // TODO: real handle
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Siravase+Chikkamagaluru", // TODO: real Google Maps link
  fssai: "FSSAI Lic. No. — TODO", // TODO: real number
  address: "Siravase Village, Jagara Hobli, Chikkamagaluru, Karnataka",
  siteName: "Annapoorneshwari Coffee Estate",
  siteUrl: "https://annapoorneshwari.example", // TODO: set to the deployed domain
} as const;

export const altitudeMetres = 906;

export function whatsappLink(message: string): string {
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function orderMessage(
  product: { name: string; variety: string },
  size: string,
  grind: string,
): string {
  return `Hi, I'd like ${size} ${product.name} ${product.variety}, ${grind.toLowerCase()}`;
}

export function shopOrderMessage(name: string, size: string, grind: string, price: number): string {
  return `Hi! I'd like to order: ${name}, ${size}, ${grind}. Price ₹${price}.`;
}

export const PHONE = "+91 7057319253";
export const PHONE_HREF = "tel:+917057319253";
export const EMAIL = "noharcosmetics@gmail.com";
export const ADDRESS = "Kanchwala Tower, Kathe Lane, Dwarka, Nashik - 422011";
export const GSTIN = "27CAAPB9203J2ZX";
export const FSSAI = "11526999001390";

export function whatsappLink(message = "Hi Nohar, I would like to know more about your products.") {
  return `https://wa.me/917057319253?text=${encodeURIComponent(message)}`;
}

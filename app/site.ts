import type { Metadata } from "next";

export const brand = "Flooferville Pet Vacations";
export const region = "North County San Diego";
export const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;
export const phone = process.env.BUSINESS_PHONE?.trim();
const phoneDigits = phone?.replace(/[^+\d]/g, "");
export const phoneHref = phoneDigits ? `tel:${phoneDigits}` : "/contact#phone";
export const smsHref = phoneDigits ? `sms:${phoneDigits}` : "/contact#phone";
export const inquiryHref = "/contact#inquiry";
export const instagramHref = "https://www.instagram.com/flooferville_vacations/";
export const instagramHandle = "@flooferville_vacations";

export const navigation = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Service area", href: "/service-area" },
  { label: "Contact", href: "/contact" },
] as const;

export function pageMetadata(pathname: string, title: string, description: string): Metadata {
  const socialTitle = `${title} | ${brand}`;
  const socialImage = { url: "/share.jpg", width: 1200, height: 630, alt: "A group of dogs on a sunny lawn" };
  return {
    title,
    description,
    ...(siteUrl && {
      alternates: { canonical: pathname },
      openGraph: { type: "website", title: socialTitle, description, url: pathname, siteName: brand, images: [socialImage] },
      twitter: { card: "summary_large_image", title: socialTitle, description, images: [socialImage] },
    }),
  };
}

export const services = [
  { id: "dogs", title: "Dog sitting", summary: "Walks, meals, playtime, and a familiar rhythm for your best friend.", detail: "Tell us about favorite routes, meal times, and how your dog likes to spend the day. We'll use those details to talk through a care plan that fits.", icon: "dog", tag: "Dogs" },
  { id: "cats", title: "Cat sitting", summary: "Fresh bowls, a tidy litter box, and company on their terms.", detail: "From a social lap cat to a shy under-the-bed expert, let us know how your cat likes to be approached, where supplies are kept, and what a normal day looks like.", icon: "cat", tag: "Cats" },
  { id: "visits", title: "Drop-in visits", summary: "A check-in when your pet needs a break, a meal, or some company.", detail: "Going out for the day or working late? Include the timing and what needs to happen during the visit so we can discuss what works for your pet and schedule.", icon: "door", tag: "Drop-ins" },
] as const;

export const communities = [
  { name: "Oceanside", lat: 33.1959, lng: -117.3795 },
  { name: "Vista", lat: 33.2, lng: -117.2425 },
  { name: "Carlsbad", lat: 33.1581, lng: -117.3506 },
  { name: "San Marcos", lat: 33.1434, lng: -117.1661 },
  { name: "Escondido", lat: 33.1192, lng: -117.0864 },
  { name: "Encinitas", lat: 33.037, lng: -117.292 },
  { name: "Rancho Santa Fe", lat: 33.0203, lng: -117.2028 },
  { name: "Rancho Bernardo", lat: 33.0228, lng: -117.0814 },
  { name: "Solana Beach", lat: 32.9912, lng: -117.2712 },
  { name: "Del Mar", lat: 32.9595, lng: -117.2653 },
] as const;

export const floofs = [
  { src: "/floofs/corgi.webp", alt: "A smiling corgi" },
  { src: "/floofs/shiba.webp", alt: "A happy shiba inu" },
  { src: "/floofs/sheepdog.webp", alt: "A fluffy sheepdog" },
  { src: "/floofs/husky.webp", alt: "A red and white husky" },
  { src: "/floofs/golden.webp", alt: "A golden retriever" },
  { src: "/floofs/cavalier.webp", alt: "A cavalier king charles spaniel" },
] as const;

export const questions = [
  { question: "How do I get started?", answer: "Share your dates, neighborhood, and a little about your pets. From there, we can discuss your routine, the kind of care you're looking for, and availability." },
  { question: "How much does pet sitting cost?", answer: "Pricing depends on the type of care, your location, your dates, and your pet's needs. Include those details when you ask for a quote." },
  { question: "Can I ask about multiple pets or special routines?", answer: "Yes. Include each pet and any feeding, mobility, or medication needs in your inquiry so we can discuss what care is appropriate before you book." },
  { question: "Is my neighborhood in the service area?", answer: "We focus on North County San Diego. Tell us your city or ZIP code and dates so we can confirm coverage and availability for your address." },
] as const;
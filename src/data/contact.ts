import { services } from "./services";

/* Options and copy for the contact form. */

export const serviceOptions = [...services.map((service) => service.title), "Not sure yet"];

/** Optional field on the form. Edit freely; the values are only labels. */
export const budgetOptions = ["Under ₹50,000", "₹50,000 – ₹2 lakh", "₹2 lakh – ₹5 lakh", "Above ₹5 lakh", "Let’s discuss"];

export const location = { city: "Ahmedabad", country: "India" };

import type { Listing } from "../types";

const KEY = "rental-listings";

export function getListings(): Listing[] {
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as Listing[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveListing(listing: Listing) {
  const all = getListings();
  all.unshift(listing);
  localStorage.setItem(KEY, JSON.stringify(all));
}

export function getListingById(id: string) {
  return getListings().find((l) => l.id === id);
}

export function clearAllListings() {
  localStorage.removeItem(KEY);
}

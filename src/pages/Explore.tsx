import React from "react";
import RentalCard from "../components/RentalCard";
import { getListings } from "../lib/storage";
import type { Listing } from "../types";

export default function Explore() {
  const [listings, setListings] = React.useState<Listing[]>(() => getListings());

  React.useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "rental-listings") {
        setListings(getListings());
      }
    };
    const handleFocus = () => setListings(getListings());

    window.addEventListener("storage", handleStorage);
    window.addEventListener("focus", handleFocus);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Explore Listings</h2>
        <p className="text-sm text-gray-500">{listings.length} result(s)</p>
      </div>

      {listings.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          No listings yet. Click <span className="font-semibold">Add Listing</span> to create one.
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          {listings.map((l) => (
            <RentalCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </section>
  );
}

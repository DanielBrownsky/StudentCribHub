import React from "react";
import { useParams } from "react-router-dom";
import { getListingById } from "../lib/storage";
import BookingModal from "../components/BookingModal";

export default function PropertyDetails() {
  const { id } = useParams();
  const listing = id ? getListingById(id) : undefined;
  const [open, setOpen] = React.useState(false);

  if (!listing) {
    return <div className="py-20 text-center">Property not found.</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="w-full h-64 md:h-96 overflow-hidden rounded">
        <img src={listing.imageData || `https://picsum.photos/seed/${listing.id}/1200/800`} alt={listing.title} className="w-full h-full object-cover" />
      </div>

      <h2 className="text-2xl font-semibold mt-4">{listing.title}</h2>
      <p className="text-sm text-gray-500">{listing.location}</p>
      <p className="mt-3 text-gray-700">{listing.description}</p>
      <p className="mt-4 font-bold text-gray-800">₦{listing.pricePerYear.toLocaleString()}</p>

      <div className="mt-6">
        <button
          onClick={() => setOpen(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
        >
          Book Now
        </button>
      </div>

      <BookingModal open={open} onClose={() => setOpen(false)} listingTitle={listing.title} />
    </div>
  );
}

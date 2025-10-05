
import { Link } from "react-router-dom";
import type { Listing } from "../types";

export default function RentalCard({ listing }: { listing: Listing }) {
  return (
    <article className="bg-white rounded-lg shadow overflow-hidden flex flex-col md:flex-row">
      <div className="w-full md:w-48 h-44 flex-shrink-0">
        <img
          src={listing.imageData || `https://picsum.photos/seed/${listing.id}/800/600`}
          alt={listing.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 flex-1">
        <h3 className="text-lg font-semibold">{listing.title}</h3>
        <p className="text-sm text-gray-500">{listing.location}</p>
        <p className="mt-2 font-bold text-gray-800">₦{listing.pricePerYear.toLocaleString()}</p>
        <div className="mt-4">
          <Link
            to={`/property/${listing.id}`}
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

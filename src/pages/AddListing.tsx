import React from "react";
import { useNavigate } from "react-router-dom";
import { saveListing } from "../lib/storage";
import type { Listing } from "../types";

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result));
    fr.onerror = reject;
    fr.readAsDataURL(file);
  });
}

export default function AddListing() {
  const nav = useNavigate();
  const [title, setTitle] = React.useState("");
  const [price, setPrice] = React.useState<number | "">("");
  const [location, setLocation] = React.useState("");
  const [imageData, setImageData] = React.useState<string | null>(null);
  const [imageFile, setImageFile] = React.useState<File | null>(null);
  const [description, setDescription] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (!imageFile) return;
    let mounted = true;
    readFileAsDataURL(imageFile).then((dataUrl) => {
      if (mounted) setImageData(dataUrl);
    }).catch(() => {
      if (mounted) setImageData(null);
    });
    return () => { mounted = false; };
  }, [imageFile]);

  return (
    <div className="bg-white rounded-lg shadow p-6 max-w-2xl">
      <h2 className="text-xl font-semibold mb-4">Add Listing</h2>

      <form onSubmit={async (e) => {
        e.preventDefault();
        setSubmitting(true);

        // ensure imageData is ready (if user selected imageFile but dataURL not yet ready)
        let finalImage = imageData;
        if (!finalImage && imageFile) {
          try {
            finalImage = await readFileAsDataURL(imageFile);
          } catch {
            finalImage = null;
          }
        }

        const newListing: Listing = {
          id: "l_" + Date.now(),
          title: title.trim(),
          pricePerYear: Number(price),
          location: location.trim(),
          imageData: finalImage || null,
          description: description.trim(),
          createdAt: new Date().toISOString(),
        };

        saveListing(newListing);

        // navigate back to explore and let the Explore page re-read localStorage
        nav("/");
      }} className="space-y-3">
        <div>
          <label className="block text-sm">Title</label>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm">Price per year (₦)</label>
          <input required type="number" value={price} onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))} className="mt-1 block w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm">Location</label>
          <input required value={location} onChange={(e) => setLocation(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm">Image (optional)</label>
          <input accept="image/*" type="file" onChange={(e) => {
            const f = e.target.files?.[0] ?? null;
            setImageFile(f);
          }} className="mt-1 block w-full" />
          {imageData && (
            <div className="mt-2">
              <img src={imageData} alt="preview" className="w-48 h-32 object-cover rounded" />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm">Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
        </div>

        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => nav("/")} className="px-4 py-2 rounded border">Cancel</button>
          <button disabled={submitting} type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
            {submitting ? "Adding..." : "Add Listing"}
          </button>
        </div>
      </form>
    </div>
  );
}

import React from "react";

export default function BookingModal({
  open,
  onClose,
  listingTitle,
}: {
  open: boolean;
  onClose: () => void;
  listingTitle: string;
}) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [studentId, setStudentId] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    if (!open) {
      setName("");
      setEmail("");
      setStudentId("");
      setSubmitted(false);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="bg-white rounded-lg shadow-lg z-10 w-full max-w-md p-6">
        <h3 className="text-lg font-semibold">Book: {listingTitle}</h3>

        {submitted ? (
          <div className="mt-4 text-green-700">
            Booking successful! We'll contact you via email. ✅
            <div className="mt-4">
              <button onClick={onClose} className="px-4 py-2 bg-blue-600 text-white rounded">Close</button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mt-4 space-y-3"
          >
            <div>
              <label className="block text-sm">Name</label>
              <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
            </div>

            <div>
              <label className="block text-sm">Email</label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
            </div>

            <div>
              <label className="block text-sm">Student ID</label>
              <input required value={studentId} onChange={(e) => setStudentId(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
            </div>

            <div className="flex items-center justify-end gap-2 mt-2">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded border">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Submit</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

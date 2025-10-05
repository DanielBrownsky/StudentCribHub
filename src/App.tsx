
import { Routes, Route, Link } from "react-router-dom";
import Explore from "./pages/Explore";
import PropertyDetails from "./pages/PropertyDetails";
import AddListing from "./pages/AddListing";

function App() {

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">StudentCribHub</h1>
          <nav className="space-x-4">
            <Link to="/" className="text-sm hover:underline">Explore</Link>
            <Link to="/add-listing" className="text-sm text-blue-600 hover:underline">Add Listing</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Explore />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/add-listing" element={<AddListing />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
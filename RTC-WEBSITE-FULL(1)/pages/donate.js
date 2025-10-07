import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Donate() {
  return (
    <div className="bg-white text-gray-900">
      <Navbar />
      <main className="py-12 px-6 max-w-3xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-rtcBurgundy">Donate</h1>
        <p className="mt-4">Your donations help us create real change for children worldwide.</p>
        <div className="mt-6">
          <button className="bg-rtcGold text-white px-6 py-3 rounded-lg shadow-md">
            Donate Now
          </button>
        </div>
        <p className="mt-2 text-sm text-gray-600">Payment integration coming soon.</p>
      </main>
      <Footer />
    </div>
  );
}
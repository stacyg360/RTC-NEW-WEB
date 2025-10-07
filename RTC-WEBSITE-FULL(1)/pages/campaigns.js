import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Campaigns() {
  return (
    <div className="bg-white text-gray-900">
      <Navbar />
      <main className="py-12 px-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-rtcBurgundy">Our Campaigns</h1>
        <div className="mt-6 space-y-4">
          <div>
            <h2 className="text-2xl font-semibold text-rtcGold">#BringBackPlay</h2>
            <p>Encouraging physical play and offline fun to support healthy child development.</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-rtcGold">#BreatheAndReboot</h2>
            <p>Helping families reset by promoting wellness and reducing digital overload.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="bg-white text-gray-900">
      <Navbar />
      <main className="text-center py-20 px-6">
        <h1 className="text-4xl font-bold text-rtcBurgundy">
          Restore Their Childhood
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg">
          Advocating for children’s digital safety, mental wellness, and the right to play. 
          Join us in building a future where children thrive offline and online.
        </p>
        <div className="mt-6 space-x-4">
          <a href="/donate" className="bg-rtcGold text-white px-6 py-3 rounded-lg shadow-md">Donate</a>
          <a href="/campaigns" className="border border-rtcGold text-rtcGold px-6 py-3 rounded-lg">Our Campaigns</a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
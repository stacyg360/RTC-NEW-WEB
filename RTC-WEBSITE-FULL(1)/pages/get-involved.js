import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function GetInvolved() {
  return (
    <div className="bg-white text-gray-900">
      <Navbar />
      <main className="py-12 px-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-rtcBurgundy">Get Involved</h1>
        <p className="mt-4">
          Join us in making a difference! You can support RTC through volunteering, 
          corporate partnerships, or spreading awareness of our mission.
        </p>
      </main>
      <Footer />
    </div>
  );
}
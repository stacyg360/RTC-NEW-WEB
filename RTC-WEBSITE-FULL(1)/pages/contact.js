import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";

export default function Contact() {
  return (
    <div className="bg-white text-gray-900">
      <Navbar />
      <main className="py-12 px-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-rtcBurgundy">Contact Us</h1>
        <p className="mt-4">Reach out for inquiries, partnerships, or support.</p>
        <form className="mt-6 space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-2 rounded" />
          <input type="email" placeholder="Your Email" className="w-full border p-2 rounded" />
          <textarea placeholder="Your Message" className="w-full border p-2 rounded"></textarea>
          <button type="submit" className="bg-rtcGold text-white px-6 py-2 rounded-lg">Send</button>
        </form>
      </main>
      <Chatbot />
      <Footer />
    </div>
  );
}
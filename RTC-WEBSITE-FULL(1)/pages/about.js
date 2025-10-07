import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <div className="bg-white text-gray-900">
      <Navbar />
      <main className="py-12 px-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-rtcBurgundy">About Us</h1>
        <p className="mt-4">
          Restore Their Childhood (RTC) is an international movement focused on protecting 
          children’s welfare and digital safety. We aim to reduce the negative impact of 
          excessive screen exposure and restore the balance between online and offline life.
        </p>
        <p className="mt-2">
          Our vision is to create a healthier, happier world where children thrive in safe, 
          nurturing environments supported by parents, schools, and global partners.
        </p>
      </main>
      <Footer />
    </div>
  );
}
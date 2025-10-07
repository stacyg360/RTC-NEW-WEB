import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-rtcBurgundy text-white p-4 flex justify-between">
      <h1 className="font-bold">RTC</h1>
      <div className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/campaigns">Campaigns</Link>
        <Link href="/get-involved">Get Involved</Link>
        <Link href="/donate">Donate</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
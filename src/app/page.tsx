import Link from "next/link";
export default function Landing() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <div className="text-8xl mb-6">🌬️</div>
      <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">AirQualityRanger</h1>
      <p className="text-xl text-gray-400 mb-8 max-w-lg">Monitor air quality, track health impacts, earn badges for clean air advocacy.</p>
      <div className="flex gap-4">
        <Link href="/dashboard" className="px-8 py-3 bg-primary rounded-xl font-semibold hover:opacity-90 transition">Get Started</Link>
        <Link href="/about" className="px-8 py-3 border border-white/20 rounded-xl hover:bg-white/5 transition">Learn More</Link>
      </div>
      <div className="mt-16 grid grid-cols-3 gap-8 text-center">
        <div><div className="text-3xl font-bold text-primary">50+</div><div className="text-gray-500">Active Quests</div></div>
        <div><div className="text-3xl font-bold text-accent">1.2K</div><div className="text-gray-500">Rangers</div></div>
        <div><div className="text-3xl font-bold text-green-400">98%</div><div className="text-gray-500">Success Rate</div></div>
      </div>
    </main>
  );
}
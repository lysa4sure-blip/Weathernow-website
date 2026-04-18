export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white text-xl font-bold">W</span>
          </div>
          <span className="text-2xl font-bold text-primary">WeatherNow</span>
        </div>
        
        <div className="hidden md:flex gap-8">
          <a href="#features" className="text-gray-600 hover:text-primary transition">Features</a>
          <a href="#earn" className="text-gray-600 hover:text-primary transition">How to Earn</a>
          <a href="#faq" className="text-gray-600 hover:text-primary transition">FAQ</a>
        </div>

        <button className="btn-primary">Download Now</button>
      </nav>
    </header>
  );
}

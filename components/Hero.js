export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-primary to-blue-600 text-white py-20 px-4">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Get Paid for Weather Updates
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            Download WeatherNow and earn real money by checking weather, referring friends, completing tasks, and watching ads. Cash out to PayPal or gift cards!
          </p>
          
          <div className="flex gap-4 flex-wrap">
            <button className="bg-secondary hover:bg-yellow-500 text-dark font-bold py-3 px-8 rounded-lg transition transform hover:scale-105">
              Download on Android
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-primary text-white font-bold py-3 px-8 rounded-lg transition">
              Learn More
            </button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6">
            <div>
              <p className="text-3xl font-bold">100K+</p>
              <p className="text-blue-100">Downloads</p>
            </div>
            <div>
              <p className="text-3xl font-bold">$2M+</p>
              <p className="text-blue-100">Paid Out</p>
            </div>
            <div>
              <p className="text-3xl font-bold">4.8★</p>
              <p className="text-blue-100">Rating</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="bg-white rounded-3xl shadow-2xl p-4 w-72 h-96">
            <div className="bg-gradient-to-b from-blue-100 to-blue-50 rounded-2xl h-full flex flex-col items-center justify-center">
              <div className="text-6xl mb-4">🌤️</div>
              <p className="text-2xl font-bold text-primary">18°</p>
              <p className="text-gray-600">Partly Cloudy</p>
              <p className="text-sm text-gray-500 mt-2">San Francisco, CA</p>
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">💰 +50 coins earned today</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

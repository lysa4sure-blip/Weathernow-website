export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-primary to-blue-600 text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-6">Ready to Start Earning?</h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Download WeatherNow today and get 100 bonus coins just for signing up. Start earning money by checking the weather!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <button className="bg-secondary hover:bg-yellow-500 text-dark font-bold py-4 px-12 rounded-lg text-lg transition transform hover:scale-105">
            Download on Android
          </button>
          <button className="border-2 border-white hover:bg-white hover:text-primary text-white font-bold py-4 px-12 rounded-lg text-lg transition">
            Learn More
          </button>
        </div>

        <div className="flex justify-center gap-8 text-sm">
          <div>
            <p className="text-2xl font-bold">100K+</p>
            <p className="text-blue-100">Active Users</p>
          </div>
          <div>
            <p className="text-2xl font-bold">$2M+</p>
            <p className="text-blue-100">Paid Out</p>
          </div>
          <div>
            <p className="text-2xl font-bold">4.8★</p>
            <p className="text-blue-100">App Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}

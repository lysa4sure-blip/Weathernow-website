export default function Features() {
  const features = [
    {
      icon: '🌤️',
      title: 'Accurate Weather',
      description: 'Real-time weather data with 5-day forecasts, hourly updates, and weather alerts',
    },
    {
      icon: '💰',
      title: 'Earn Daily',
      description: 'Get 100+ coins just for checking the weather. Earn more with streaks and bonuses',
    },
    {
      icon: '👥',
      title: 'Refer Friends',
      description: 'Share your code and earn 500 coins for each friend who joins',
    },
    {
      icon: '✅',
      title: 'Complete Tasks',
      description: 'Earn coins by completing simple weather-related tasks',
    },
    {
      icon: '📺',
      title: 'Watch Ads',
      description: 'Watch short ads and earn 5-20 coins per video',
    },
    {
      icon: '💳',
      title: 'Cash Out Anytime',
      description: 'Convert coins to PayPal cash or gift cards with no minimum threshold',
    },
  ];

  return (
    <section id="features" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Why Choose WeatherNow?</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          WeatherNow combines accurate weather forecasting with genuine earning opportunities. It's the only weather app that pays you for staying informed.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition transform hover:scale-105">
              <p className="text-5xl mb-4">{feature.icon}</p>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

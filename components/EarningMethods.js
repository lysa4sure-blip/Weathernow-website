export default function EarningMethods() {
  const methods = [
    {
      title: 'Daily Login Rewards',
      earnings: '100 coins/day',
      description: 'Check in daily and earn coins. Build streaks for bonus multipliers up to 5x!',
      bonus: '+500 bonus coins for 7-day streak',
    },
    {
      title: 'Referral Program',
      earnings: '500 coins per friend',
      description: 'Share your unique referral code and earn coins when friends join',
      bonus: 'Unlimited earning potential',
    },
    {
      title: 'Complete Tasks',
      earnings: '50-200 coins per task',
      description: 'Check specific weather conditions, share forecasts, and complete simple tasks',
      bonus: 'New tasks added daily',
    },
    {
      title: 'Watch Ads',
      earnings: '5-20 coins per video',
      description: 'Watch short ads and earn coins. No forced viewing, completely optional',
      bonus: 'Watch up to 10 ads daily',
    },
  ];

  return (
    <section id="earn" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Multiple Ways to Earn</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          WeatherNow offers four proven methods to earn real money. The more you engage, the more you earn.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {methods.map((method, index) => (
            <div key={index} className="border-2 border-primary rounded-xl p-8 hover:bg-blue-50 transition">
              <h3 className="text-2xl font-bold text-primary mb-2">{method.title}</h3>
              <p className="text-3xl font-bold text-secondary mb-4">{method.earnings}</p>
              <p className="text-gray-600 mb-4">{method.description}</p>
              <div className="bg-blue-100 text-primary p-3 rounded-lg text-sm font-semibold">
                💡 {method.bonus}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-primary to-blue-600 text-white rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-2">Earning Example</h3>
          <p className="mb-4">A typical user earns:</p>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <p className="text-2xl font-bold">100</p>
              <p className="text-sm">Daily login</p>
            </div>
            <div>
              <p className="text-2xl font-bold">+50</p>
              <p className="text-sm">Tasks</p>
            </div>
            <div>
              <p className="text-2xl font-bold">+30</p>
              <p className="text-sm">Ads</p>
            </div>
            <div>
              <p className="text-2xl font-bold">= 180/day</p>
              <p className="text-sm">~$5-10/month</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

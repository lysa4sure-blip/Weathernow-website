export default function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Download the App',
      description: 'Get WeatherNow from Amazon Appstore or Samsung Galaxy Store. Free to download, no credit card required.',
    },
    {
      number: '2',
      title: 'Create Your Account',
      description: 'Sign up with your email. You\'ll get 100 bonus coins just for joining!',
    },
    {
      number: '3',
      title: 'Start Earning',
      description: 'Check the weather daily, complete tasks, refer friends, and watch ads to earn coins.',
    },
    {
      number: '4',
      title: 'Cash Out',
      description: 'Convert your coins to PayPal cash or gift cards anytime. No minimum threshold!',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">How It Works</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Getting started with WeatherNow is simple. Follow these four easy steps and start earning today.
        </p>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-xl p-8 shadow-md h-full">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-1 bg-primary transform -translate-y-1/2"></div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="btn-primary text-lg">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  );
}

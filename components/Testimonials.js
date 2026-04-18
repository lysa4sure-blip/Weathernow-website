export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Student',
      rating: 5,
      text: 'I\'ve earned $50 in just 2 weeks! I check the weather anyway, so why not get paid for it?',
    },
    {
      name: 'John D.',
      role: 'Working Professional',
      rating: 5,
      text: 'Great app! The referral program is amazing. I\'ve earned extra income just by sharing with friends.',
    },
    {
      name: 'Maria L.',
      role: 'Stay-at-home Parent',
      rating: 5,
      text: 'Perfect for earning a little extra money in my spare time. The interface is so easy to use!',
    },
    {
      name: 'Alex K.',
      role: 'Freelancer',
      rating: 5,
      text: 'Love this app! Accurate weather forecasts AND I earn money. Win-win situation!',
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">What Users Say</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Join thousands of satisfied users earning real money with WeatherNow.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
              <div className="flex items-center gap-2 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-bold text-primary">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

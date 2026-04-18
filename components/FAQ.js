'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'Is WeatherNow really free?',
      answer: 'Yes! WeatherNow is completely free to download and use. You never have to pay anything to earn coins.',
    },
    {
      question: 'How much money can I earn?',
      answer: 'Most users earn $5-15 per month with regular usage. Heavy users who refer friends can earn $50+ monthly.',
    },
    {
      question: 'When can I cash out?',
      answer: 'You can cash out anytime to PayPal or gift cards. There\'s no minimum threshold - even $1 can be withdrawn.',
    },
    {
      question: 'Is my data safe?',
      answer: 'Yes! We use bank-level encryption and never sell your data. Your privacy is our top priority.',
    },
    {
      question: 'How do referrals work?',
      answer: 'Share your unique referral code with friends. When they download and sign up, you both get 500 coins!',
    },
    {
      question: 'Does the app use a lot of battery?',
      answer: 'No! WeatherNow is optimized for battery efficiency. It uses minimal data and battery compared to other apps.',
    },
  ];

  return (
    <section id="faq" className="py-20 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Frequently Asked Questions</h2>
        <p className="text-center text-gray-600 mb-12">
          Have questions? We\'ve got answers.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition"
              >
                <h3 className="font-bold text-left text-primary">{faq.question}</h3>
                <span className={`text-2xl text-primary transition transform ${openIndex === index ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

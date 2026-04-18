import '../styles/globals.css';

export const metadata = {
  title: 'WeatherNow - Get Paid for Weather Updates',
  description: 'Download WeatherNow and earn real money by checking weather, referring friends, completing tasks, and watching ads. Cash out to PayPal or gift cards!',
  keywords: 'weather app, earn money, rewards, weather forecast, referral program',
  openGraph: {
    title: 'WeatherNow - Get Paid for Weather Updates',
    description: 'Download WeatherNow and start earning today!',
    url: 'https://weathernow.app',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a7ea4" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}

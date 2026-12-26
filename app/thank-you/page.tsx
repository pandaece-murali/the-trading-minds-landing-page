import Link from "next/link";
import { CalendarDays, Check, Clock3, MessageCircle } from "lucide-react";

export default function ThankYouPage() {
  return (
    <main className="thank-you-page">
      <section className="thank-you-card" aria-labelledby="thank-you-title">
        <div className="thank-you-check" aria-hidden="true">
          <Check size={34} strokeWidth={3} />
        </div>
        <p className="thank-you-eyebrow">The Trading Minds</p>
        <h1 id="thank-you-title">Thank you for registering!</h1>
        <p className="thank-you-copy">
          If your ₹99 payment was successful, your registration is complete.
          You&apos;ll receive the webinar joining details by email or WhatsApp.
        </p>

        <div className="thank-you-details">
          <p><CalendarDays size={19} aria-hidden="true" />10, 11, 12 January 2027</p>
          <p><Clock3 size={19} aria-hidden="true" />7:30 PM IST</p>
        </div>

        <p className="thank-you-help">Need help with your registration?</p>
        <a
          className="thank-you-support"
          href="https://wa.me/917483670128"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={19} aria-hidden="true" />
          WhatsApp +91 7483670128
        </a>
        <Link className="thank-you-home" href="/">Back to the webinar page</Link>
      </section>
    </main>
  );
}

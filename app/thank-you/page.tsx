import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  Check,
  Clock3,
  Mail,
  MessageCircle,
  Video,
} from "lucide-react";

const communities = [
  {
    name: "WhatsApp Community",
    description: "Instant Zoom links & alerts",
    badge: "Recommended",
    icon: MessageCircle,
    items: [
      "Webinar reminders",
      "Important announcements",
      "Learning resources",
      "Be part of our active community",
    ],
    action: "Join WhatsApp Community",
    href: "https://chat.whatsapp.com/DL1h2npq3vv4M5CEBdka6A",
    tone: "whatsapp",
  },
  {
    name: "Telegram Community",
    description: "Resources & market updates",
    badge: "Official",
    icon: MessageCircle,
    items: [
      "Updates & announcements",
      "Market insights",
      "Learning resources",
      "Community discussions",
    ],
    action: "Join Telegram Community",
    href: "https://t.me/+R_gNkUxzBJ20hWea",
    tone: "telegram",
  },
];

const learningBenefits = [
  "Recording of 3 sessions will be provided which covers fundamentals & technicals",
  "1 week of tool access which would be taught in 2nd Session",
  'Free PDF of "Profitable Trader", a book launched by Trading minds which talks about key attributes one needs to follow to win the market',
];

export default function ThankYouPage() {
  return (
    <main className="thanks-page">
      <header className="thanks-header">
        <a className="thanks-brand" href="#top" aria-label="The Trading Minds">
          <Image
            src="/images/logo.png"
            alt="The Trading Minds Logo"
            width={64}
            height={64}
            priority
          />
          <span>
            <strong>THE TRADING MINDS</strong>
            <small>Learn. Understand. Trade with Discipline.</small>
          </span>
        </a>
        <nav className="thanks-nav" aria-label="Page navigation">
          <a href="#communities">Community</a>
          <a href="#learn">Learn</a>
          <a href="#support">Support</a>
        </nav>
      </header>

      <section className="thanks-hero" id="top" aria-labelledby="thanks-title">
        <div className="thanks-hero-copy">
          <div className="thanks-success-icon" aria-hidden="true">
            <Check size={31} strokeWidth={3} />
          </div>
          <p className="thanks-kicker">Seat Reserved Successfully</p>
          <h1 id="thanks-title">Registration Confirmed!</h1>
          <p className="thanks-lead">
            You&apos;re officially registered for The Trading Minds Webinar.
          </p>
          <p className="thanks-description">
            Your seat has been successfully reserved. We&apos;re excited to have you with us!
          </p>
          <div className="thanks-event-details">
            <article className="thanks-schedule">
              <CalendarDays aria-hidden="true" />
              <span>
                <small>Dates &amp; times</small>
                <strong>10th Jan – 7:30 PM IST</strong>
                <strong>11th Jan – 7:30 PM IST</strong>
                <strong>12th Jan – 9:00 AM &amp; 7:30 PM IST</strong>
              </span>
            </article>
            <article>
              <Video aria-hidden="true" />
              <span><small>Venue</small><strong>Live on Zoom</strong></span>
            </article>
          </div>
          <p className="thanks-important">
            <BadgeCheck size={20} aria-hidden="true" />
            <span><strong>Important:</strong> Join WhatsApp &amp; Telegram below to receive your Zoom link and reminders.</span>
          </p>
        </div>
      </section>

      <section className="thanks-section thanks-community-section" id="communities" aria-labelledby="community-title">
        <div className="thanks-section-heading">
          <p className="thanks-kicker">STEP 2 — STAY CONNECTED</p>
          <h2 id="community-title">Join Our Communities</h2>
          <p>Stay connected to receive webinar reminders, important announcements, learning resources and more.</p>
        </div>
        <div className="thanks-community-grid">
          {communities.map((community) => {
            const Icon = community.icon;
            return (
              <article className={`thanks-community-card thanks-${community.tone}`} key={community.name}>
                <div className="thanks-community-top">
                  <span className="thanks-community-icon"><Icon size={24} aria-hidden="true" /></span>
                  <span className="thanks-community-badge">{community.badge}</span>
                </div>
                <h3>{community.name}</h3>
                <p className="thanks-community-description">{community.description}</p>
                <ul>
                  {community.items.map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}
                </ul>
                <a className="thanks-action-button" href={community.href} target="_blank" rel="noreferrer">
                  {community.action}<ArrowRight size={18} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="thanks-learn-section" id="learn" aria-labelledby="learn-title">
        <div className="thanks-learn-card">
          <div className="thanks-learn-copy">
            <p className="thanks-kicker">TAKE THE NEXT STEP</p>
            <h2 id="learn-title">Want to Go Further?</h2>
            <p>The webinar is just the beginning. Continue your learning journey with The Trading Minds for just</p>
            <div className="thanks-price"><strong>₹499</strong><span>One-Time</span></div>
            <div className="thanks-value-tags"><span>ONE-TIME ACCESS</span><span>LIFETIME VALUE</span></div>
            <a className="thanks-action-button thanks-learn-button" href="https://pages.razorpay.com/pl_TlPcE3dkneJwc9/view" target="_blank" rel="noreferrer">
              Continue Learning – ₹499<ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <ul className="thanks-benefits">
            {learningBenefits.map((benefit) => (
              <li key={benefit}><BookOpen size={19} aria-hidden="true" /><span>{benefit}</span></li>
            ))}
          </ul>
        </div>
        <div className="thanks-stats" aria-label="The Trading Minds community statistics">
          <div><strong>50,000+</strong><span>LEARNERS TRUST US</span></div>
          <div><strong>4.8 ★</strong><span>GOOGLE RATING</span></div>
          <div><strong>30+</strong><span>YEARS OF EXPERIENCE</span></div>
        </div>
      </section>

      <section className="thanks-support-section" id="support" aria-labelledby="support-title">
        <div className="thanks-section-heading">
          <p className="thanks-kicker">WE&apos;RE HERE FOR YOU</p>
          <h2 id="support-title">Need Help?</h2>
          <p>Have a question about the webinar or your registration? Our team is here to help.</p>
        </div>
        <div className="thanks-support-grid">
          <a href="https://wa.me/918951456331?text=Hi%2C%20I%20have%20a%20question%20about%20The%20Trading%20Minds%20webinar.%20Please%20help%20me." target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" />
            <span><small>WhatsApp</small><strong>+91 8951456331</strong><em>Chat with Us</em></span>
            <ArrowRight aria-hidden="true" />
          </a>
          <a href="mailto:contact@thetradingminds.com">
            <Mail aria-hidden="true" />
            <span><small>Email</small><strong>contact@thetradingminds.com</strong><em>Send an Email</em></span>
            <ArrowRight aria-hidden="true" />
          </a>
          <article>
            <Clock3 aria-hidden="true" />
            <span><small>Support Hours</small><strong>Mon – Sat</strong><strong>10 AM – 7 PM IST</strong><em>Active during working hours</em></span>
          </article>
        </div>
      </section>

      <footer className="thanks-footer">
        <p>©2026 The Trading Minds Pvt. Ltd. All rights reserved.</p>
        <p>SEBI Registered Research Analyst · Reg. No. INH000023700</p>
      </footer>
    </main>
  );
}

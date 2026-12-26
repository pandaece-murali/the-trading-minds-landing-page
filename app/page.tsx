
"use client";

import Image from "next/image";
import { Fragment } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  CalendarDays,
  Video,
  Languages,
  BadgeCheck,
  UserPlus,
  ShieldCheck,
  GraduationCap,
  BookOpen,
  ChartCandlestick,
  Brain,
  Users,
  MessageCircle,
  Mail,
  Phone,
  ChevronDown,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

const PAYMENT_URL =
  process.env.NEXT_PUBLIC_PAYMENT_URL ||
  "https://pages.razorpay.com/pl_TyPQCN4Lv2aGac/view";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917483670128";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}`;

const galleryImages = ["t9", "t8", "t4", "t3", "s3", "s1", "s", "s4", "DSC_0032"];

const faqs = [
  {
    question: "Webinar ಯಾವ language ನಲ್ಲಿ ಇರುತ್ತದೆ?",
    answer: "Sessions Kannada & English ನಲ್ಲಿ ನಡೆಯುತ್ತವೆ. Beginners ಗಾಗಿ simple, easy-to-follow language ಬಳಸಲಾಗುತ್ತದೆ. No complex jargon.",
  },
  {
    question: "ಪ್ರತಿ session ಎಷ್ಟು ಹೊತ್ತು?",
    answer: "ಪ್ರತಿದಿನ ಸುಮಾರು 1 to 1.5 hours (Day 3 ನಲ್ಲಿ 9:00 AM ಮತ್ತು 7:30 PM sessions). Recordings ನೀಡಲಾಗುವುದಿಲ್ಲ — ಎಲ್ಲಾ sessions attend ಮಾಡಿ.",
  },
  {
    question: "ಹೇಗೆ join ಮಾಡುವುದು?",
    answer: "Register on this page and complete the ₹99 payment. You'll instantly receive confirmation with joining details via email/WhatsApp.",
  },
  {
    question: "Session miss ಆದರೆ?",
    answer: "ಇದು live educational webinar ಮತ್ತು recordings ಇರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ full experience ಗಾಗಿ ಎಲ್ಲಾ sessions attend ಮಾಡುವಂತೆ plan ಮಾಡಿ.",
  },
  {
    question: "ಇದು tips ಅಥವಾ signals service ಆಗಿದೆಯೇ?",
    answer: "ಇಲ್ಲ. ಇದು educational webinar ಮಾತ್ರ. ನಾವು ಈ webinar ನಲ್ಲಿ stock tips, signals ಅಥವಾ personalised investment advice ನೀಡುವುದಿಲ್ಲ.",
  },
  {
    question: "Refund policy ಏನು?",
    answer: "The ₹99 registration fee is non-refundable, given the nominal amount and the value of the educational content provided.",
  },
];

const days = [
  {
    number: "Day 1",
    date: "10 January",
    time: "7:30 PM",
    title: "Market Basics",
    topics: [
      "Stock market ಹೇಗೆ work ಮಾಡುತ್ತದೆ",
      "Key terms, simple language ನಲ್ಲಿ",
      "Demand ಮತ್ತು supply ನಿಂದ prices ಹೇಗೆ move ಆಗುತ್ತವೆ",
    ],
  },
  {
    number: "Day 2",
    date: "11 January",
    time: "7:30 PM",
    title: "Charts & Risk",
    topics: [
      "Candlestick charts ಪರಿಚಯ",
      "Demand/supply zones, RSI, moving averages: ಇವು ಏನು, ಇವುಗಳ limitations ಏನು",
      "Risk management ಮತ್ತು stop-loss concept",
    ],
  },
  {
    number: "Day 3",
    date: "12 January",
    time: "9:00 AM ಮತ್ತು 7:30 PM",
    title: "Practice & Mindset",
    topics: [
      "ಹಳೆಯ market examples ಬಳಸಿ chart-reading practice ಮತ್ತು Q&A",
      "Trading psychology: fear ಮತ್ತು greed",
      "ಮುಂದೆ ಕಲಿಯಲು roadmap",
    ],
  },
];

const dayIcons = [BookOpen, ChartCandlestick, Brain];

const importantTerms = [
  "Stock market",
  "Key terms",
  "Demand/supply zones",
  "Candlestick charts",
  "moving averages",
  "Risk management",
  "stop-loss concept",
  "chart-reading practice",
  "Trading psychology",
  "Beginners",
  "working professionals",
  "business owners",
  "Students (18+)",
  "stock tips",
  "trading signals",
  "Buy/sell recommendations",
  "Profit",
  "returns",
];

const importantTermsPattern = new RegExp(
  `(${importantTerms
    .sort((a, b) => b.length - a.length)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})`,
  "gi",
);

function HighlightText({ text }: { text: string }) {
  return text.split(importantTermsPattern).map((part, index) =>
    importantTerms.some((term) => term.toLowerCase() === part.toLowerCase()) ? (
      <strong
        className={`important-word ${getImportantWordStyle(part)}`}
        key={`${part}-${index}`}
      >
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function getImportantWordStyle(word: string) {
  if (/risk|stop-loss|profit|returns|signals|recommendations/i.test(word)) {
    return "important-word--risk";
  }
  if (/beginner|professionals|business owners|students/i.test(word)) {
    return "important-word--audience";
  }
  return "important-word--concept";
}

function FeeText({ text }: { text: string }) {
  return text.split("₹99").map((part, index, pieces) => (
    <Fragment key={`${part}-${index}`}>
      {part}
      {index < pieces.length - 1 && <span className="fee-highlight">₹99</span>}
    </Fragment>
  ));
}

function RegisterButton({
  className = "",
  children,
  icon: Icon = ArrowUpRight,
  iconTone = "blue",
}: {
  className?: string;
  children?: React.ReactNode;
  icon?: LucideIcon;
  iconTone?: "blue" | "cyan" | "green" | "purple" | "coral";
}) {
  return (
    <a
      href={PAYMENT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`register-btn register-btn--${iconTone} ${className}`}
    >
      {typeof children === "string" ? (
        <FeeText text={children} />
      ) : children || (
        <FeeText text="Register for ₹99" />
      )}
      <Icon size={19} aria-hidden="true" />
    </a>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="top-marquee">
        <div className="top-marquee-track">
          <span className="top-marquee-copy"><strong className="webinar-highlight">3-Day Educational Webinar · Kannada &amp; English</strong> · 10, 11 &amp; 12 January 2027 · 10 &amp; 11 Jan: 7:30 PM IST · 12 Jan: 9:00 AM and 7:30 PM IST · Live on Zoom · <span className="fee-marquee">Fee <del>₹499</del> <strong>₹99</strong></span></span>
          <span className="top-marquee-copy" aria-hidden="true"><strong className="webinar-highlight">3-Day Educational Webinar · Kannada &amp; English</strong> · 10, 11 &amp; 12 January 2027 · 10 &amp; 11 Jan: 7:30 PM IST · 12 Jan: 9:00 AM and 7:30 PM IST · Live on Zoom · <span className="fee-marquee">Fee <del>₹499</del> <strong>₹99</strong></span></span>
        </div>
      </div>

      {/* NAVBAR */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#home" className="logo">
            <Image
              src="/images/logo.png"
              alt="The Trading Minds"
              width={52}
              height={70}
              priority
            />
          </a>

          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            <a href="#curriculum" onClick={closeMenu}>Curriculum</a>
            <a href="#educators" onClick={closeMenu}>Educators</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <RegisterButton className="nav-register" icon={ArrowUpRight} iconTone="blue">Register · ₹99</RegisterButton>
          </nav>

          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="eyebrow"><Languages size={17} aria-hidden="true" /><span className="webinar-highlight">3-Day Educational Webinar · Kannada &amp; English</span></div>
            <h1><span className="hero-keyword hero-keyword--market">Stock market</span> ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ? <span className="hero-keyword hero-keyword--language">ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲೇ</span> ಕಲಿಯಿರಿ.</h1>
            <p className="hero-description">
              <HighlightText text="Market basics, chart reading ಮತ್ತು risk management. Beginners ಗಾಗಿ simple ಆಗಿ." />
            </p>

            <div className="hero-info">
              <div><CalendarDays /><span><strong>Webinar dates:</strong> 10, 11 and 12 January 2027</span></div>
              <div><Clock3 /><span><strong>Session timings:</strong> 10 &amp; 11 January at 7:30 PM IST · 12 January at 9:00 AM and 7:30 PM IST</span></div>
              <div><Video /><span><strong>Join online:</strong> Live on Zoom</span></div>
            </div>

            <div className="hero-price">
              <h2 className="hero-fee"><span className="hero-fee-label">Fee</span><del aria-label="Original fee ₹499">₹499</del><strong>₹99</strong></h2>
              <RegisterButton icon={Video} iconTone="cyan">Join the Webinar · ₹99</RegisterButton>
            </div>

            <div className="hero-trust">
              <ShieldCheck size={19} />
              <div>
                <strong>SEBI Registered Research Analyst</strong>
                <p>Reg. No. INH000023700</p>
                <p>BSE Enlistment No. 6804.</p>
                <p>Education only, investment advice ಅಲ್ಲ.</p>
              </div>
            </div>
          </div>

          <div className="hero-image-wrap">
            <div className="hero-image">
              <Image
                src="/images/s3.avif"
                alt="Participants learning at a live The Trading Minds session"
                fill
                preload
                quality={75}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="cover-image"
              />
              <div className="hero-photo-tag">
                <span aria-hidden="true" />
                3-Day Educational Webinar
              </div>
            </div>


          </div>
        </div>
      </section>

      {/* WHAT YOU WILL LEARN */}
      <section className="section curriculum" id="curriculum">
        <div className="container">
          <div className="section-heading">
            <h2>What you will learn</h2>
          </div>
          <div className="day-icon-row" aria-hidden="true">
            {dayIcons.map((Icon, index) => (
              <div className={`day-icon-tile day-icon-tile-${index + 1}`} key={index}>
                <Icon size={31} strokeWidth={2.3} />
              </div>
            ))}
          </div>
          <div className="day-grid">
            {days.map((day) => (
              <article className="day-card" key={day.number}>
                <div className="day-top">
                  <span className="day-number">{day.number}</span>
                  <span className="day-date"><CalendarDays size={14} aria-hidden="true" />{day.date}</span>
                </div>
                <div className="day-time"><Clock3 size={15} />{day.time}</div>
                <h3>{day.title}</h3>
                <ul>
                  {day.topics.map((topic, index) => (
                    <li key={index}><CheckCircle2 size={17} /><span><HighlightText text={topic} /></span></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="curriculum-note">All examples are for education only. They are not buy, sell or hold recommendations.</p>
        </div>
      </section>

      {/* WHO IT IS FOR / WHAT THIS WEBINAR IS NOT */}
      <section className="section audience" id="about">
        <div className="container audience-grid">
          <div>
            <h2 className="audience-focus-heading">Who is this webinar for?</h2>
            <div className="audience-list">
              <div><span className="audience-icon"><GraduationCap /></span><div><p><HighlightText text="Stock market basics ಕಲಿಯಲು ಬಯಸುವ beginners" /></p></div></div>
              <div><span className="audience-icon"><Users /></span><div><p><HighlightText text="Working professionals ಮತ್ತು business owners" /></p></div></div>
              <div><span className="audience-icon"><BookOpen /></span><div><p><HighlightText text="Students (18+)" /></p></div></div>
            </div>
            <p className="audience-intro">Prior knowledge ಬೇಕಾಗಿಲ್ಲ.</p>
          </div>

          <div className="not-included">
            <h2 className="not-for-heading">This webinar is not for:</h2>
            <div className="not-item"><div><p><HighlightText text="Stock tips ಅಥವಾ trading signals ಇಲ್ಲ" /></p></div></div>
            <div className="not-item"><div><p><HighlightText text="Buy/sell recommendations ಇಲ್ಲ" /></p></div></div>
            <div className="not-item"><div><p><HighlightText text="Profit ಅಥವಾ returns ನ promise ಇಲ್ಲ" /></p></div></div>
            <RegisterButton icon={BadgeCheck} iconTone="green">Register Now · ₹99</RegisterButton>
          </div>
        </div>
      </section>

      {/* YOUR EDUCATORS */}
      <section className="section educators" id="educators">
        <div className="container">
          <div className="section-heading"><h2>Meet Your Educators</h2></div>
          <div className="educator-grid">
            <article className="educator-card">
              <div className="educator-image"><Image src="/images/DSC08306.avif" alt="Pavan Joshi" fill quality={75} sizes="(max-width: 768px) 100vw, 50vw" className="cover-image educator-portrait" /></div>
              <div className="educator-info">
                <h3>Pavan Joshi</h3>
                <p className="educator-role">Co-Founder &amp; Head Trainer</p>
                <p className="educator-skills">Technical Analysis | Chart Reading | Risk Management</p>
                <p className="educator-bio">Learn stock market concepts, technical analysis and risk management through structured educational sessions.</p>
              </div>
            </article>
            <article className="educator-card">
              <div className="educator-image"><Image src="/images/vinay.avif" alt="Vinay Kumar Shetty" fill quality={75} sizes="(max-width: 768px) 100vw, 50vw" className="cover-image educator-portrait" /></div>
              <div className="educator-info">
                <h3>Vinay Kumar Shetty</h3>
                <p className="educator-role">Co-Founder &amp; Market Educator</p>
                <p className="educator-skills">Stock Market Fundamentals | Technical Analysis | Trading Psychology</p>
                <p className="educator-bio">Understand market fundamentals, technical concepts and trading psychology through practical educational discussions.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section gallery-section">
        <div className="container">
          <div className="section-heading"><h2>A GLIMPSE INTO OUR LEARNING</h2></div>

          <div className="gallery-grid">
            <div className="gallery-track">
              {[...galleryImages, ...galleryImages].map((item, index) => (
                <div className="gallery-image" key={`${item}-${index}`} aria-hidden={index >= galleryImages.length}>
                  <Image
                    src={`/images/${item}.avif`}
                    alt={index >= galleryImages.length ? "" : `The Trading Minds educational gallery ${index + 1}`}
                    fill
                    quality={70}
                    unoptimized
                    loading="eager"
                    sizes="(max-width: 768px) 78vw, 320px"
                    className="cover-image"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REGISTRATION CTA */}
      <section className="registration-section">
        <div className="container registration-inner"><RegisterButton icon={UserPlus} iconTone="purple">Sign Up · ₹99</RegisterButton></div>
      </section>

      {/* FAQ */}
      <section className="section faq-section" id="faq">
        <div className="container faq-grid">
          <div className="faq-heading"><h2>FAQ</h2></div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div className="faq-item" key={index}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}>
                  <span>{faq.question}</span>
                  <ChevronDown className={openFaq === index ? "rotate" : ""} size={20} />
                </button>
                {openFaq === index && <div className="faq-answer"><FeeText text={faq.answer} /></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="support-strip">
        <div className="container support-inner">
          <p className="support-label">Support:</p>
          <a className="support-contact support-whatsapp" href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <span className="whatsapp-mark" aria-hidden="true"><MessageCircle /><Phone /></span>
            WhatsApp +91 7483670128
          </a>
          <a className="support-contact" href="mailto:contact@thetradingminds.com">
            <Mail size={23} aria-hidden="true" />contact@thetradingminds.com
          </a>
          <p className="support-hours">Mon–Sat, 10 AM–7 PM IST</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-brandline">
            <Image src="/images/logo.png" alt="The Trading Minds" width={52} height={70} />
          </div>
          <div className="footer-company">
            <p>Trending Trading Minds Private Limited · SEBI Registered Research Analyst – INH000023700 · BSE Enlistment No. – 6804 · Contact Person: Madhuri Dinesh · Registered Office: No. 36, Ayappa Colony, Davangere, Harihar, Davanagere, Karnataka – 577601 · Email: contact@thetradingminds.com · Phone: +91 7483670128 · Website: thetradingminds.com</p>
          </div>
          <div className="disclaimer">
            <div className="disclaimer-block">
              <h4>Standard warning:</h4>
              <p>Investments in securities market are subject to market risks. Read all the related documents carefully before investing.</p>
              <p>Securities market ನಲ್ಲಿನ investments market risks ಗೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ. Invest ಮಾಡುವ ಮೊದಲು ಎಲ್ಲಾ related documents ಅನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಓದಿ.</p>
            </div>
            <div className="disclaimer-block">
              <h4>Registration disclaimer:</h4>
              <p>Registration granted by SEBI, enlistment with BSE and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.</p>
              <p>SEBI ನೀಡಿದ registration, BSE enlistment ಮತ್ತು NISM certification, intermediary ಯ performance ಅನ್ನು ಅಥವಾ investors ಗೆ returns ಅನ್ನು ಯಾವುದೇ ರೀತಿಯಲ್ಲಿ guarantee ಮಾಡುವುದಿಲ್ಲ.</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>This site is not part of or endorsed by Meta Platforms, Inc.</p>
            <div className="footer-links">
              <span>Links:</span>
              <a href="/terms">Terms</a>
              <a href="/privacy">Privacy Policy</a>
              <a href="/refund-policy">Refund Policy</a>
              <a href="/risk-disclosure">Risk Disclosure</a>
              <a href="/grievance-redressal">Grievance Redressal</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY REGISTER */}
      <div className="mobile-sticky">
        <div className="fixed-cta-details">
          <span className="fixed-cta-title"><span className="webinar-highlight">3-Day Webinar · Kannada &amp; English</span></span>
          <div><CalendarDays size={16} aria-hidden="true" /><span>10, 11, 12 January 2027</span></div>
          <div><Clock3 size={16} aria-hidden="true" /><span>10 &amp; 11 Jan: 7:30 PM · 12 Jan: 9 AM &amp; 7:30 PM IST</span></div>
        </div>
        <RegisterButton icon={ArrowRight} iconTone="coral">Join Now · ₹99</RegisterButton>
      </div>
    </main>
  );
}

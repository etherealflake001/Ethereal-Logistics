import Link from "next/link";
import Figures from "@/components/Figures";
import Freight from "@/components/Freight";
import HeroTrack from "@/components/HeroTrack";
import HeroVideo from "@/components/HeroVideo";
import { company } from "@/lib/company";

const services = [
  ["Same day", "Riders collect and deliver within about 40 km, around Enugu for now.", "/book"],
  ["Nationwide", "Send from any state to any state, standard or express.", "/book"],
  ["International", "Land, sea or air. Tell us what you are sending.", "/book?type=international"],
];
const faqs = [
  ["Can you collect outside Enugu?", "Yes. Our base is in Enugu, but you can send from anywhere to anywhere. Enter both addresses when you book. If the map cannot find one, drop a pin on the exact spot."],
  ["How do I pay?", "You pay when you book, by card or bank transfer through Paystack. You see the price before paying, and you get a tracking ID once payment goes through."],
  ["How do I track a parcel?", "Type your tracking ID into the tracking box to see the current stage. When a rider is sharing their location, you can also follow them on a map."],
  ["How do I send something abroad?", "Ask for an international quote and tell us what you are sending, its weight and where it is going. We reply about land, sea or air. Duties and customs charges may apply."],
  ["What items can I send?", "You can request delivery for suitable parcels, documents and freight. Some restricted, dangerous or prohibited items cannot be accepted. If you are unsure about an item, contact us before booking."],
  ["Will I receive a tracking number?", "Yes. Once your booking and payment are confirmed, you receive a unique tracking ID. Keep it handy so you can check your shipment’s progress."],
  ["Can I change my pickup or delivery details?", "If you need to correct an address or booking detail, contact our team as soon as possible. Changes may not be possible once a rider has collected the parcel or a shipment is in transit."],
];

export default function Home() {
  return (
    <div className="-my-10">
      <section className="rise">
        <HeroVideo>
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[.19em] text-white/90 backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF7B45]" />
              Logistics, without the runaround
            </div>
            <h1 className="hero-headline max-w-3xl text-5xl font-bold leading-[.98] tracking-[-.055em] sm:text-7xl lg:text-[88px]">
              <span className="block">{["Say", "less."].map((w, i) => <span key={w} className="word" style={{ animationDelay: `${i * 180}ms` }}>{w}&nbsp;</span>)}</span>
              <span className="block text-[#FF9A6C]">{["It’s", "coming."].map((w, i) => <span key={w} className="word" style={{ animationDelay: `${360 + i * 180}ms` }}>{w}&nbsp;</span>)}</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              Land, sea and air. From the first mile to the final doorstep, your delivery is in motion.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/book" className="btn hero-cta">Get a price <span aria-hidden="true">↗</span></Link>
              <Link href="/track" className="btn-ghost hero-ghost">Track a parcel</Link>
            </div>
          </div>
        </HeroVideo>
      </section>

      <section className="py-14 text-center md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#E95D25]">Stay in the know</p>
        <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Where is your parcel?</h2>
        <p className="mx-auto mt-4 max-w-lg text-dim">Your delivery journey, all in one place. Enter your tracking ID to see the latest update.</p>
        <div className="flex justify-center"><HeroTrack /></div>
      </section>

      <section id="services" className="py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#E95D25]">What we move</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">What are you sending?</h2>
          </div>
          <p className="max-w-sm text-dim">The right delivery option for wherever life needs it to go.</p>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {services.map(([name, text, href], i) => (
            <li key={name}>
              <Link href={href} className="service-tile tile flex h-full min-h-60 flex-col justify-between gap-8 p-7">
                <span className="flex items-center justify-between text-xs font-semibold uppercase tracking-[.16em] opacity-60"><span>0{i + 1} / Service</span><span>↗</span></span>
                <div>
                  <h3 className="text-3xl font-bold">{name}</h3>
                  <p className="mt-3 opacity-75">{text}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Figures />
      <Freight />

      <section id="about" className="bleed bg-mist">
        <div className="wrap grid gap-12 py-20 md:grid-cols-[.8fr_1.2fr] md:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#E95D25]">A little clarity</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Good questions. Straight answers.</h2>
            <p className="mt-5 text-lg text-dim">Sending something shouldn’t feel like guesswork. Here’s what to know before your parcel leaves.</p>
            <Link href="/book" className="btn mt-7">Make a booking <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="faq-list">
            {faqs.map(([q, a], i) => (
              <details key={q} className="faq-item group border-b border-line py-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-semibold marker:hidden">
                  <span>{q}</span>
                  <span className="faq-plus grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-xl font-normal transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="faq-answer max-w-2xl pt-3 leading-7 text-dim">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#E95D25]">We’re one message away</p>
        <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Talk to us.</h2>
        <p className="mt-4 text-dim">{company.address}. Open {company.hours}.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a className="btn" href={`https://wa.me/${company.whatsapp}`}>Message us on WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </div>
  );
}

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
];

export default function Home() {
  return (
    <div className="-my-10">
      <section className="rise py-14 text-center md:py-20">
        <h1 className="mx-auto max-w-4xl text-5xl font-bold sm:text-7xl lg:text-8xl">Anywhere to anywhere.</h1>
        <p className="mx-auto mt-5 max-w-xl text-xl text-dim">Land, sea and air. Tracked all the way.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/book" className="btn">Get a price</Link>
          <Link href="/track" className="btn-ghost">Track a parcel</Link>
        </div>
        <div className="mt-12"><HeroVideo /></div>
      </section>

      <section className="py-8 text-center">
        <h2 className="text-4xl font-bold sm:text-5xl">Where is your parcel?</h2>
        <div className="flex justify-center"><HeroTrack /></div>
      </section>

      <section id="services" className="py-10">
        <h2 className="text-4xl font-bold sm:text-5xl">What are you sending?</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {services.map(([name, text, href]) => (
            <li key={name}>
              <Link href={href} className="tile flex h-full min-h-56 flex-col justify-end gap-3 p-7">
                <h3 className="text-3xl font-bold">{name}</h3>
                <p className="opacity-80">{text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Figures />
      <Freight />

      <section id="about" className="bleed bg-mist">
        <div className="wrap grid gap-10 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold">Based in Enugu. Sending everywhere.</h2>
            <p className="mt-5 text-lg text-dim">{company.about}</p>
          </div>
          <div>
            {faqs.map(([q, a]) => (
              <details key={q} className="border-b border-line py-4">
                <summary className="cursor-pointer text-lg font-semibold">{q}</summary>
                <p className="pop mt-2 pb-2 text-dim">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 text-center">
        <h2 className="text-4xl font-bold">Talk to us</h2>
        <p className="mt-4 text-dim">{company.address}. Open {company.hours}.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a className="btn" href={`https://wa.me/${company.whatsapp}`}>Message us on WhatsApp</a>
        </div>
      </section>
    </div>
  );
}

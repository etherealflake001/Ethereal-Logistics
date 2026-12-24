import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/company";

const services = [
  ["Same day", "For pickups and drop-offs within about 40 km, around Enugu and nearby towns.", "/book"],
  ["Across Nigeria", "Parcels for other states travel by road. Choose standard or express.", "/book"],
  ["International", "Send us the details for air or ocean freight and ask for a quote.", "/book?type=international"],
];

const steps = [
  ["Get a price", "Enter the pickup address, drop-off address and weight."],
  ["Book and pay", "Pay by card or bank transfer. You get a tracking ID."],
  ["Follow the parcel", "Check each stage online. When a rider is sharing their location, you can see it on a map."],
];

export default function Home() {
  return (
    <div className="-my-10">
      <section className="bleed bg-[#0E0F11] text-white">
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div className="rise">
            <h1 className="text-4xl font-extrabold sm:text-6xl">Send it from Enugu. Follow it to the door.</h1>
            <p className="mt-5 max-w-md text-lg text-[#C9CDD2]">Same-day riders around Enugu and road delivery to other states.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book" className="btn">Get a price</Link>
              <Link href="/track" className="btn-ghost">Track a parcel</Link>
            </div>
          </div>
          <Image src="/images/rider-scooter.jpg" alt="Delivery riders in traffic with a red parcel box" width={738} height={399} priority className="rise w-full rounded-md" />
        </div>
        <div className="wrap pb-6" aria-hidden="true"><div className="road"><i /></div></div>
      </section>

      <section id="services" className="py-16">
        <h2 className="text-3xl font-bold sm:text-4xl">Where is it going?</h2>
        <ul className="mt-8 border-t border-[#0E0F11]">
          {services.map(([name, text, href]) => (
            <li key={name} className="border-b border-line">
              <Link href={href} className="grid gap-2 py-6 transition-[padding,background-color] hover:bg-mist hover:px-4 md:grid-cols-[1fr_2fr_auto] md:items-center">
                <h3 className="text-2xl font-bold">{name}</h3>
                <p className="text-dim">{text}</p>
                <span className="font-semibold text-signal">{name === "International" ? "Ask for a quote" : "Get a price"}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-10 pb-16 md:grid-cols-2">
        <Image src="/images/rider-parking.jpg" alt="A rider setting off with a delivery box" width={547} height={365} className="w-full self-start rounded-md" />
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">How a delivery works</h2>
          <ol className="mt-6 border-l-2 border-signal">
            {steps.map(([title, text]) => (
              <li key={title} className="pb-6 pl-5">
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-dim">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="about" className="bleed bg-mist">
        <div className="wrap py-16">
          <h2 className="text-3xl font-bold sm:text-4xl">Based in Independence Layout</h2>
          <p className="mt-5 max-w-2xl text-lg">{company.about}</p>
        </div>
      </section>

      <section id="contact" className="py-16">
        <h2 className="text-3xl font-bold sm:text-4xl">Talk to us</h2>
        <p className="mt-4">{company.address}. Open {company.hours}.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn" href={`https://wa.me/${company.whatsapp}`}>Message us on WhatsApp</a>
          <a className="btn-ghost" href={`tel:${company.phone.replace(/\s/g, "")}`}>Call {company.phone}</a>
        </div>
      </section>
    </div>
  );
}

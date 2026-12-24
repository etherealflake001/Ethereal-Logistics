import Image from "next/image";
import Link from "next/link";
import DeliveryStory from "@/components/DeliveryStory";
import HeroTrack from "@/components/HeroTrack";
import { company } from "@/lib/company";

const services = [
  ["Same day", "For pickups and drop-offs within about 40 km, around Enugu and nearby towns.", "/book"],
  ["Across Nigeria", "Send from any state to any state by road. Choose standard or express.", "/book"],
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
      <section className="bleed overflow-hidden bg-[radial-gradient(90%_80%_at_85%_10%,#1D4468,#0A1B2E_65%)] text-white">
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div className="rise">
            <h1 className="text-5xl font-bold sm:text-7xl">Your parcel has places to be.</h1>
            <p className="mt-5 max-w-md text-lg text-[#C5D2E0]">Send from anywhere, to anywhere. Across Nigeria or overseas, from our base in Enugu.</p>
            <HeroTrack />
            <Link href="/book" className="btn mt-4">Get a price</Link>
          </div>
          <DeliveryStory />
        </div>
      </section>

      <section id="services" className="py-16">
        <h2 className="text-3xl font-bold sm:text-4xl">Where is it going?</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-6">
          {services.map(([name, text, href], i) => (
            <li key={name} className={i === 0 ? "md:col-span-3" : i === 1 ? "md:col-span-3" : "md:col-span-6"}>
              <Link href={href} className="tile flex h-full min-h-44 flex-col justify-between gap-6 p-7">
                <h3 className="text-3xl font-bold">{name}</h3>
                <p className="opacity-80">{text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-10 pb-16 md:grid-cols-2">
        <Image src="/images/rider-parking.jpg" alt="A rider setting off with a delivery box" width={547} height={365} className="w-full self-start rounded-[28px]" />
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

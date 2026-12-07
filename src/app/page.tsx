import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/company";

const services = [
  ["Standard", "Delivery in 2 to 5 days to any state in Nigeria. Suited to documents, parcels and regular shipments."],
  ["Express", "Delivery in 1 to 2 days for parcels that cannot wait. Available nationwide."],
  ["Same day", "Collected within hours and delivered the same day, in Enugu and towns up to about 40 km away."],
];

const steps = [
  ["Get a price", "Enter the pickup and drop-off addresses and the weight."],
  ["Book and pay", "Pay securely online with a card or bank transfer."],
  ["We collect", "A rider picks up your parcel and the status updates."],
  ["Follow it to the door", "Enter your tracking ID at any time to see where it is."],
];

const gallery = [
  ["rider-smile.jpg", 390, 280, "A smiling delivery rider in a red shirt sitting on a scooter", "md:col-span-2"],
  ["riders-lineup.jpg", 515, 388, "A line of riders on motorbikes with delivery boxes", "md:col-span-2"],
  ["riders-parked.jpg", 684, 448, "Delivery riders waiting beside parked motorbikes", "md:col-span-2"],
  ["courier-helmet.jpg", 678, 452, "A smiling courier in a cycling helmet", "md:col-span-3"],
  ["parcel-handover.jpg", 679, 450, "A rider handing a parcel to a customer", "col-span-2 md:col-span-3"],
] as const;

export default function Home() {
  return (
    <>
      <section className="grid items-center gap-10 py-6 md:grid-cols-2">
        <div>
          <h1 className="text-5xl font-bold leading-[1.05] sm:text-6xl">{company.tagline}</h1>
          <p className="mt-5 max-w-md text-lg">
            Book online, pay securely, and check the status of your parcel at any time with a tracking ID.
          </p>
          <form action="/track" className="mt-8 flex max-w-md flex-col gap-2 sm:flex-row">
            <input name="id" required aria-label="Tracking ID" placeholder="Tracking ID, e.g. ETH-1A2B3C4D" className="field" />
            <button className="btn shrink-0">Track parcel</button>
          </form>
          <p className="mt-4">
            <Link href="/book" className="underline underline-offset-4 hover:text-white">Get a price and book a delivery</Link>
          </p>
        </div>
        <svg viewBox="0 0 480 360" role="img" aria-label="A delivery route from pickup to destination" className="w-full">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="#2b2d31" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="480" height="360" fill="url(#grid)" />
          <path d="M40 300 C 150 300 110 170 240 190 S 370 70 440 60" pathLength={1000} className="route"
            fill="none" stroke="#d91e2a" strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="300" r="7" fill="#c0c4cc" />
          <g className="pin">
            <circle cx="440" cy="60" r="13" fill="none" stroke="#c0c4cc" />
            <circle cx="440" cy="60" r="6" fill="#d91e2a" />
          </g>
          <text x="56" y="332" fill="#c0c4cc" fontSize="14">Pickup</text>
          <text x="368" y="38" fill="#c0c4cc" fontSize="14">Delivered</text>
        </svg>
      </section>

      <section id="services" className="mt-24 grid items-start gap-10 lg:grid-cols-[1fr_420px]">
        <div>
          <h2 className="text-4xl font-bold">Services</h2>
          <div className="mt-6 border-t border-line">
            {services.map(([title, text]) => (
              <div key={title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[160px_1fr]">
                <h3 className="text-2xl font-semibold">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
        <Image src="/images/rider-scooter.jpg" width={738} height={399}
          alt="A delivery rider on a red scooter carrying a red delivery box"
          className="aspect-[4/3] w-full border border-line object-cover" />
      </section>

      <section className="mt-24">
        <h2 className="text-4xl font-bold">How it works</h2>
        <ol className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title}>
              <span className="font-display text-5xl font-bold text-brand">{i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{title}</h3>
              <p className="mt-1 text-dim">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24">
        <h2 className="text-4xl font-bold">On the road</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-6">
          {gallery.map(([file, w, h, alt, span]) => (
            <Image key={file} src={`/images/${file}`} width={w} height={h} alt={alt}
              className={`aspect-[3/2] w-full border border-line object-cover ${span}`} />
          ))}
        </div>
      </section>

      <section id="about" className="mt-24 grid items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold">About {company.name}</h2>
          <p className="mt-4 max-w-xl">{company.about}</p>
        </div>
        <Image src="/images/rider-parking.jpg" width={547} height={365}
          alt="A rider with a red delivery box on a motorbike, waiting in a car park"
          className="w-full border border-line" />
      </section>

      <section id="contact" className="mt-24 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold">Where we deliver</h2>
          <p className="mt-4 max-w-md">{company.coverage}</p>
        </div>
        <div>
          <h2 className="text-4xl font-bold">Contact</h2>
          <dl className="mt-4 space-y-3">
            <div><dt className="text-dim">Office</dt><dd className="text-white">{company.address}</dd></div>
            <div>
              <dt className="text-dim">Phone</dt>
              <dd><a href={`tel:${company.phone.replace(/\s/g, "")}`} className="text-white underline underline-offset-4">{company.phone}</a></dd>
            </div>
            <div>
              <dt className="text-dim">Email</dt>
              <dd><a href={`mailto:${company.email}`} className="text-white underline underline-offset-4">{company.email}</a></dd>
            </div>
            <div><dt className="text-dim">Hours</dt><dd className="text-white">{company.hours}</dd></div>
          </dl>
          <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" className="btn-ghost mt-6">
            Message us on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}


import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/company";

const services = [
  {
    number: "01",
    title: "Standard",
    description:
      "Delivery in 2 to 5 days to any state in Nigeria. Suited to documents, parcels and regular shipments.",
    tag: "EVERYDAY DELIVERY",
  },
  {
    number: "02",
    title: "Express",
    description:
      "Delivery in 1 to 2 days for parcels that cannot wait. Available nationwide.",
    tag: "PRIORITY DELIVERY",
  },
  {
    number: "03",
    title: "Same day",
    description:
      "Collected within hours and delivered the same day, in Enugu and towns up to about 40 km away.",
    tag: "LOCAL DELIVERY",
  },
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
    <main className="overflow-hidden">

      {/* HERO */}
      <section className="relative isolate overflow-hidden rounded-2xl bg-[#173B38] px-6 py-14 text-white sm:px-10 md:py-20 lg:px-16">

        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-20">
          <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-[#E9AD35]/50" />
          <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full border border-[#E9AD35]/40" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#A5B49B]/10 blur-3xl" />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">

          {/* Hero content */}
          <div className="relative z-10 animate-rise">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">
              <span className="h-2 w-2 animate-location rounded-full bg-[#E9AD35]" />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#F5F3EA]">
                YOUR JOURNEY, OUR PRIORITY
              </span>
            </div>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-[#E9AD35]">
              ETHEREAL LOGISTICS
            </p>

            <h1 className="max-w-xl text-5xl font-bold leading-[1.05] tracking-tight text-[#F5F3EA] sm:text-6xl lg:text-7xl">
              {company.tagline}
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-white/75 sm:text-lg">
              Book online, pay securely, and check the status of your parcel
              at any time with a tracking ID.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/book" className="btn-amber">
                Book a shipment
                <span aria-hidden="true">→</span>
              </Link>

              <a
                href="#track"
                className="inline-flex items-center justify-center rounded-md border border-white/30 px-5 py-3 font-semibold text-white transition-all duration-300 hover:border-[#E9AD35] hover:bg-white/10"
              >
                Track a parcel
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm text-white/65">
              <span>✓ Secure payments</span>
              <span>✓ Nationwide delivery</span>
              <span>✓ Shipment tracking</span>
            </div>
          </div>

          {/* Animated logistics illustration */}
          <div className="relative animate-fade">

            <div className="absolute inset-10 rounded-full bg-[#E9AD35]/10 blur-3xl" />

            <svg
              viewBox="0 0 620 440"
              role="img"
              aria-label="Illustrated delivery truck travelling along an animated pickup-to-delivery route"
              className="relative w-full overflow-visible"
            >
              <defs>
                <linearGradient id="truckBody" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F5F3EA" />
                  <stop offset="100%" stopColor="#CBD5C8" />
                </linearGradient>

                <linearGradient id="truckCab" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E9AD35" />
                  <stop offset="100%" stopColor="#C88C23" />
                </linearGradient>

                <pattern
                  id="heroGrid"
                  width="38"
                  height="38"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1" fill="#FFFFFF" opacity="0.18" />
                </pattern>
              </defs>

              <rect
                width="620"
                height="440"
                fill="url(#heroGrid)"
                opacity="0.6"
              />

              {/* Route */}
              <path
                d="M65 330 C130 330 125 220 220 245 S350 345 400 210 S500 115 555 85"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray="7 10"
                opacity="0.35"
              />

              <path
                d="M65 330 C130 330 125 220 220 245 S350 345 400 210 S500 115 555 85"
                fill="none"
                stroke="#E9AD35"
                strokeWidth="3"
                strokeLinecap="round"
                pathLength="1000"
                className="route"
              />

              {/* Pickup marker */}
              <circle cx="65" cy="330" r="12" fill="#E9AD35" opacity="0.2" />
              <circle cx="65" cy="330" r="6" fill="#E9AD35" />

              <text x="65" y="365" fill="#F5F3EA" fontSize="13" textAnchor="middle">
                PICKUP
              </text>

              {/* Destination marker */}
              <g className="pin">
                <circle cx="555" cy="85" r="22" fill="#E9AD35" opacity="0.15" />
                <circle cx="555" cy="85" r="10" fill="#E9AD35" />
                <circle cx="555" cy="85" r="4" fill="#173B38" />
              </g>

              <text x="555" y="52" fill="#F5F3EA" fontSize="13" textAnchor="middle">
                DESTINATION
              </text>

              {/* Delivery truck */}
              <g className="animate-delivery">
                <ellipse
                  cx="310"
                  cy="315"
                  rx="145"
                  ry="15"
                  fill="#071E1B"
                  opacity="0.35"
                />

                {/* Cargo body */}
                <rect
                  x="185"
                  y="190"
                  width="225"
                  height="115"
                  rx="12"
                  fill="url(#truckBody)"
                />

                <path
                  d="M185 202 Q185 190 197 190 H398 Q410 190 410 202 V215 H185 Z"
                  fill="#E9AD35"
                />

                {/* Cargo logo */}
                <text
                  x="298"
                  y="244"
                  fill="#173B38"
                  fontSize="22"
                  fontWeight="bold"
                  textAnchor="middle"
                  letterSpacing="2"
                >
                  ETHEREAL
                </text>

                <text
                  x="298"
                  y="265"
                  fill="#53645A"
                  fontSize="10"
                  textAnchor="middle"
                  letterSpacing="3"
                >
                  LOGISTICS
                </text>

                {/* Cab */}
                <path
                  d="M410 222 L445 222 Q455 222 463 237 L493 276 V305 H410 Z"
                  fill="url(#truckCab)"
                />

                {/* Window */}
                <path
                  d="M425 233 H443 Q449 233 454 243 L475 270 H425 Z"
                  fill="#173B38"
                />

                <path
                  d="M429 237 H442 Q447 237 450 245 L466 267 H429 Z"
                  fill="#A5C0B9"
                  opacity="0.8"
                />

                {/* Bumper and lights */}
                <rect x="481" y="282" width="12" height="12" rx="3" fill="#F5F3EA" />
                <rect x="410" y="297" width="85" height="8" rx="3" fill="#B88A35" />

                {/* Wheels */}
                <g>
                  <circle cx="240" cy="304" r="25" fill="#172723" />
                  <circle cx="240" cy="304" r="11" fill="#A5B49B" />
                  <circle cx="240" cy="304" r="5" fill="#173B38" />

                  <circle cx="449" cy="304" r="25" fill="#172723" />
                  <circle cx="449" cy="304" r="11" fill="#A5B49B" />
                  <circle cx="449" cy="304" r="5" fill="#173B38" />
                </g>

                {/* Motion lines */}
                <path d="M135 235 H165 M120 255 H165 M145 275 H165"
                  stroke="#E9AD35"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </g>

              {/* Floating location badge */}
              <g className="animate-float">
                <rect x="390" y="110" width="125" height="42" rx="10"
                  fill="#F5F3EA" />
                <circle cx="407" cy="131" r="5" fill="#E9AD35" />
                <text x="419" y="135" fill="#173B38" fontSize="11" fontWeight="bold">
                  ON THE MOVE
                </text>
              </g>

            </svg>

            <div className="absolute bottom-2 right-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#E9AD35]">
                EVERY PARCEL MATTERS
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                Moving what matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRACKING */}
      <section id="track" className="relative z-10 mx-auto -mt-5 max-w-5xl px-4">
        <div className="rounded-xl border border-line bg-white p-6 shadow-xl shadow-[#173B38]/5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="section-label">SHIPMENT TRACKING</p>
              <h2 className="mt-2 text-2xl font-bold">Where is your parcel?</h2>
            </div>
            <span className="rounded-full bg-[#E9AD35]/15 px-3 py-1.5 text-xs font-semibold text-[#173B38]">
              REAL-TIME UPDATES
            </span>
          </div>

          <form action="/track" className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              name="id"
              required
              aria-label="Tracking ID"
              placeholder="Enter your tracking ID, e.g. ETH-1A2B3C4D"
              className="field min-w-0 flex-1 rounded-md"
            />
            <button className="btn shrink-0">
              Track parcel <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mt-24">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="section-label">WHAT WE OFFER</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Delivery, your way.</h2>
          </div>
          <Link href="/book" className="font-semibold text-olive underline underline-offset-4 hover:text-[#B88A35]">
            Book a shipment →
          </Link>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="card-interactive group p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-4xl font-bold text-[#D9DED5] transition-colors group-hover:text-[#E9AD35]">
                  {service.number}
                </span>
                <span className="rounded-full bg-[#173B38]/5 px-3 py-1.5 text-[10px] font-bold tracking-wider text-olive">
                  {service.tag}
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-bold">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-dim">
                {service.description}
              </p>

              <Link
                href="/book"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-olive transition-all group-hover:gap-4"
              >
                Choose service <span>→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* FEATURE IMAGE */}
      <section className="mt-24 grid items-center gap-10 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-2xl bg-[#173B38] p-3">
          <Image
            src="/images/rider-scooter.jpg"
            width={738}
            height={399}
            alt="A delivery rider on a red scooter carrying a red delivery box"
            className="aspect-[4/3] w-full rounded-xl object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
          <div className="absolute bottom-7 left-7 rounded-lg bg-[#173B38]/90 px-5 py-3 text-white backdrop-blur-md">
            <p className="text-xs font-semibold tracking-widest text-[#E9AD35]">
              ETHEREAL DELIVERY
            </p>
            <p className="mt-1 font-semibold">Always moving forward.</p>
          </div>
        </div>

        <div>
          <p className="section-label">THE ETHEREAL EXPERIENCE</p>
          <h2 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
            Every delivery deserves a better journey.
          </h2>
          <p className="mt-5 leading-8 text-dim">
            We make sending and receiving parcels simpler with convenient
            bookings, secure payments and shipment updates you can follow.
          </p>
          <Link href="/book" className="btn mt-7">
            Get a delivery price →
          </Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mt-24 rounded-2xl bg-[#173B38] px-6 py-12 text-white sm:px-10 lg:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9AD35]">
          SIMPLE FROM START TO FINISH
        </p>
        <h2 className="mt-3 text-4xl font-bold text-[#F5F3EA] sm:text-5xl">
          How it works
        </h2>

        <ol className="mt-10 grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="animate-rise" style={{ animationDelay: `${i * 120}ms` }}>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E9AD35]/50 bg-[#E9AD35]/10 text-xl font-bold text-[#E9AD35]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-xl font-bold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* GALLERY */}
      <section className="mt-24">
        <div>
          <p className="section-label">BEHIND EVERY DELIVERY</p>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">On the road.</h2>
          <p className="mt-4 max-w-xl leading-7 text-dim">
            The people, journeys and everyday moments that keep your deliveries moving.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-6">
          {gallery.map(([file, w, h, alt, span]) => (
            <div
              key={file}
              className={`group overflow-hidden rounded-xl bg-[#173B38]/5 ${span}`}
            >
              <Image
                src={`/images/${file}`}
                width={w}
                height={h}
                alt={alt}
                className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mt-24 grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="section-label">GET TO KNOW US</p>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
            About {company.name}
          </h2>
          <p className="mt-5 max-w-xl leading-8 text-dim">{company.about}</p>

          <div className="mt-7 flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-[#E9AD35]" />
            <span className="text-sm font-semibold text-olive">
              Moving what matters.
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl">
          <Image
            src="/images/rider-parking.jpg"
            width={547}
            height={365}
            alt="A rider with a red delivery box on a motorbike, waiting in a car park"
            className="w-full transition-transform duration-700 hover:scale-105"
          />
        </div>
      </section>

      {/* COVERAGE AND CONTACT */}
      <section id="contact" className="mt-24 grid gap-8 md:grid-cols-2">

        <div className="rounded-2xl bg-[#E9AD35]/15 p-7 sm:p-9">
          <p className="section-label">OUR NETWORK</p>
          <h2 className="mt-3 text-3xl font-bold">Where we deliver.</h2>
          <p className="mt-5 leading-8 text-dim">{company.coverage}</p>
          <Link href="/book" className="btn mt-7">
            Book a delivery →
          </Link>
        </div>

        <div className="rounded-2xl border border-line bg-white p-7 sm:p-9">
          <p className="section-label">WE'RE HERE TO HELP</p>
          <h2 className="mt-3 text-3xl font-bold">Contact us.</h2>

          <dl className="mt-7 space-y-5">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-dim">Office</dt>
              <dd className="mt-1 font-medium text-earth">{company.address}</dd>
            </div>

            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-dim">Phone</dt>
              <dd className="mt-1">
                <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="font-medium text-olive hover:text-[#B88A35]">
                  {company.phone}
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-dim">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${company.email}`} className="font-medium text-olive hover:text-[#B88A35]">
                  {company.email}
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-dim">Hours</dt>
              
<dd className="mt-1 font-medium text-earth">
  Monday – Saturday, 8:00 AM – 6:00 PM
</dd>
</div>
</dl>
</div>
</section>

{/* FINAL CTA */}
<section className="mt-24 rounded-2xl bg-[#173B38] px-6 py-14 text-center text-white sm:px-10">
  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9AD35]">
    READY WHEN YOU ARE
  </p>
  <h2 className="mt-4 text-4xl font-bold text-[#F5F3EA] sm:text-5xl">
    Let's get your parcel moving.
  </h2>
  <p className="mx-auto mt-5 max-w-xl leading-7 text-white/70">
    From booking to delivery, we're here to make every journey simpler.
  </p>
  <Link href="/book" className="btn-amber mt-8">
    Book your shipment →
  </Link>
</section>

</main>
);
}


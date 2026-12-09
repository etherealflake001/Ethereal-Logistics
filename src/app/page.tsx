
import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/company";

const services = [
  {
    number: "01",
    title: "Air Freight",
    description:
      "Fast international shipping for parcels, documents and time-sensitive cargo.",
    tag: "INTERNATIONAL AIR",
    symbol: "✈",
  },
  {
    number: "02",
    title: "Ocean Freight",
    description:
      "A practical transportation option for larger shipments and commercial cargo.",
    tag: "GLOBAL SEA FREIGHT",
    symbol: "🚢",
  },
  {
    number: "03",
    title: "Local Delivery",
    description:
      "Reliable pickup and last-mile delivery within our local service areas.",
    tag: "DOMESTIC DELIVERY",
    symbol: "📦",
  },
];

const steps = [
  {
    number: "01",
    title: "Request a quote",
    description:
      "Enter your collection and destination details to explore shipping options.",
  },
  {
    number: "02",
    title: "Confirm your shipment",
    description:
      "Review your available quote and complete the booking process.",
  },
  {
    number: "03",
    title: "We collect your parcel",
    description:
      "Your shipment begins its journey through the selected transport network.",
  },
  {
    number: "04",
    title: "Delivery to destination",
    description:
      "Follow your shipment using its tracking ID.",
  },
];

const gallery = [
  {
    image: "rider-smile.jpg",
    alt: "A smiling delivery rider sitting on a scooter",
    className: "md:col-span-2",
  },
  {
    image: "riders-lineup.jpg",
    alt: "Delivery riders on motorbikes with delivery boxes",
    className: "md:col-span-2",
  },
  {
    image: "riders-parked.jpg",
    alt: "Delivery riders waiting beside parked motorbikes",
    className: "md:col-span-2",
  },
  {
    image: "courier-helmet.jpg",
    alt: "A courier wearing a delivery helmet",
    className: "md:col-span-3",
  },
  {
    image: "parcel-handover.jpg",
    alt: "A rider handing a parcel to a customer",
    className: "md:col-span-3",
  },
];

function GlobalJourneyAnimation() {
  return (
    <div className="global-journey relative mx-auto w-full max-w-[620px] overflow-hidden rounded-2xl border border-white/10 bg-[#102D2B] p-2 sm:p-4">
      <style>{`
        .global-journey { isolation: isolate; }

        .journey-parcel {
          animation: parcelDrop 24s infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .journey-truck {
          animation: truckStage 24s infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .journey-ship {
          animation: shipStage 24s infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .journey-plane {
          animation: planeStage 24s infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .journey-destination {
          animation: destinationStage 24s infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .journey-route {
          stroke-dasharray: 8 12;
          animation: routeFlow 5s linear infinite;
        }

        .journey-cloud {
          animation: cloudDrift 16s linear infinite;
        }

        .journey-cloud-two {
          animation: cloudDrift 22s linear infinite reverse;
        }

        .journey-wave {
          animation: waveMove 4s ease-in-out infinite;
        }

        .journey-wave-two {
          animation: waveMove 5s ease-in-out infinite reverse;
        }

        .journey-glow {
          animation: glowPulse 3s ease-in-out infinite;
        }

        @keyframes parcelDrop {
          0%, 3% { opacity: 0; transform: translateY(-45px) scale(.7); }
          7%, 13% { opacity: 1; transform: translateY(0) scale(1); }
          17%, 100% { opacity: 0; transform: translateY(35px) scale(.5); }
        }

        @keyframes truckStage {
          0%, 12% { opacity: 0; transform: translateX(-90px); }
          17% { opacity: 1; transform: translateX(0); }
          32% { opacity: 1; transform: translateX(45px); }
          39%, 100% { opacity: 0; transform: translateX(150px); }
        }

        @keyframes shipStage {
          0%, 32% { opacity: 0; transform: translateX(-120px); }
          39% { opacity: 1; transform: translateX(0); }
          55% { opacity: 1; transform: translateX(25px); }
          62%, 100% { opacity: 0; transform: translateX(130px); }
        }

        @keyframes planeStage {
          0%, 55% { opacity: 0; transform: translate(-100px, 35px) scale(.85); }
          63% { opacity: 1; transform: translate(0, 0) scale(1); }
          79% { opacity: 1; transform: translate(55px, -25px) scale(1.05); }
          86%, 100% { opacity: 0; transform: translate(150px, -70px) scale(.9); }
        }

        @keyframes destinationStage {
          0%, 80% { opacity: 0; transform: scale(.6); }
          87%, 96% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(.6); }
        }

        @keyframes routeFlow {
          to { stroke-dashoffset: -100; }
        }

        @keyframes cloudDrift {
          from { transform: translateX(-70px); }
          to { transform: translateX(80px); }
        }

        @keyframes waveMove {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }

        @keyframes glowPulse {
          0%, 100% { opacity: .35; }
          50% { opacity: .8; }
        }

        @media (prefers-reduced-motion: reduce) {
          .global-journey *,
          .global-journey *::before,
          .global-journey *::after {
            animation: none !important;
          }

          .journey-parcel { opacity: 1; }
          .journey-truck { opacity: 1; }
          .journey-ship { opacity: .8; }
          .journey-plane { opacity: .8; }
          .journey-destination { opacity: 1; }
        }
      `}</style>

      <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-[#214A46] via-[#173B38] to-[#102D2B]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-[#E9AD35] blur-[100px]" />
          <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#A5B49B] blur-[100px]" />
        </div>

        <div className="relative px-3 pb-2 pt-5 sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[9px] font-bold tracking-[0.2em] text-[#E9AD35] sm:text-[10px]">
              THE ETHEREAL JOURNEY
            </span>
            <span className="flex items-center gap-2 text-[9px] font-semibold tracking-wider text-white/60 sm:text-[10px]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E9AD35]" />
              INTERNATIONAL SHIPPING
            </span>
          </div>

          <svg
            viewBox="0 0 620 390"
            role="img"
            aria-label="Animated parcel shipping journey by truck, cargo ship and aircraft."
            className="relative mt-2 w-full"
          >
            <defs>
              <linearGradient id="cargoBox" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F5D58A" />
                <stop offset="100%" stopColor="#D69B2D" />
              </linearGradient>
              <linearGradient id="truckPaint" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F5F3EA" />
                <stop offset="100%" stopColor="#A5B49B" />
              </linearGradient>
              <linearGradient id="planePaint" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F5F3EA" />
                <stop offset="100%" stopColor="#C9D7D0" />
              </linearGradient>
              <pattern id="globalGrid" width="35" height="35" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#FFFFFF" opacity=".2" />
              </pattern>
            </defs>

            <rect width="620" height="390" fill="url(#globalGrid)" />

            <g className="journey-cloud" opacity=".35" fill="#F5F3EA">
              <ellipse cx="110" cy="76" rx="35" ry="9" />
              <ellipse cx="130" cy="70" rx="20" ry="13" />
              <ellipse cx="430" cy="110" rx="40" ry="8" />
            </g>

            <g className="journey-cloud-two" opacity=".2" fill="#F5F3EA">
              <ellipse cx="330" cy="55" rx="38" ry="8" />
              <ellipse cx="350" cy="48" rx="22" ry="12" />
            </g>

            <path
              d="M65 260 C160 90 250 100 310 190 S470 280 555 100"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeDasharray="5 10"
              opacity=".3"
            />

            <path
              d="M65 260 C160 90 250 100 310 190 S470 280 555 100"
              fill="none"
              stroke="#E9AD35"
              strokeWidth="2.5"
              className="journey-route"
              pathLength="1000"
            />

            <g className="journey-parcel">
              <path d="M275 105 L310 86 L345 105 L310 124 Z" fill="#F5D58A" />
              <path d="M275 105 V143 L310 162 V124 Z" fill="#C88C23" />
              <path d="M310 124 V162 L345 143 V105 Z" fill="url(#cargoBox)" />
              <path d="M310 86 V124" stroke="#9A6A20" strokeWidth="3" />
              <path d="M297 94 L323 108" stroke="#9A6A20" strokeWidth="2" />
              <rect x="302" y="133" width="16" height="12" rx="2" fill="#F5F3EA" />
            </g>

            <g className="journey-truck">
              <ellipse cx="290" cy="291" rx="115" ry="12" fill="#061C19" opacity=".45" />
              <rect x="190" y="205" width="190" height="76" rx="9" fill="url(#truckPaint)" />
              <path d="M190 215 Q190 205 200 205 H370 Q380 205 380 215 V226 H190Z" fill="#E9AD35" />
              <text x="285" y="251" fill="#173B38" textAnchor="middle" fontSize="17" fontWeight="bold" letterSpacing="2">ETHEREAL</text>
              <text x="285" y="266" fill="#53645A" textAnchor="middle" fontSize="8" letterSpacing="2">LOGISTICS</text>
              <path d="M380 228 H414 Q425 228 432 242 L450 265 V281 H380Z" fill="#E9AD35" />
              <path d="M392 235 H413 Q420 235 424 246 L437 263 H392Z" fill="#173B38" />
              <circle cx="235" cy="282" r="16" fill="#102D2B" />
              <circle cx="235" cy="282" r="7" fill="#A5B49B" />
              <circle cx="410" cy="282" r="16" fill="#102D2B" />
              <circle cx="410" cy="282" r="7" fill="#A5B49B" />
            </g>

            <path d="M0 290 Q80 278 160 290 T320 290 T480 290 T640 290 V390 H0Z" fill="#0B3434" opacity=".8" />
            <path d="M0 310 Q80 300 160 310 T320 310 T480 310 T640 310" fill="none" stroke="#A5B49B" strokeWidth="2" opacity=".25" className="journey-wave" />
            <path d="M0 335 Q80 325 160 335 T320 335 T480 335 T640 335" fill="none" stroke="#A5B49B" strokeWidth="2" opacity=".2" className="journey-wave-two" />

            <g className="journey-ship">
              <path d="M150 272 H480 L448 320 H190Z" fill="#173B38" stroke="#E9AD35" strokeWidth="2" />
              <rect x="195" y="228" width="55" height="42" fill="#D69B2D" />
              <rect x="254" y="228" width="55" height="42" fill="#A5B49B" />
              <rect x="313" y="228" width="55" height="42" fill="#D69B2D" />
              <rect x="372" y="228" width="55" height="42" fill="#A5B49B" />
              <rect x="427" y="245" width="38" height="25" fill="#F5F3EA" />
              <path d="M435 245 V220 H455 V245" fill="#F5F3EA" />
              <rect x="442" y="225" width="7" height="8" fill="#173B38" />
            </g>

            <g className="journey-plane">
              <path
                d="M125 184 L278 171 L330 115 Q338 108 345 115 L318 171 L450 159 L480 168 L318 192 L280 243 Q270 250 263 243 L278 192 L125 184Z"
                fill="url(#planePaint)"
                stroke="#E9AD35"
                strokeWidth="2"
              />
              <path d="M165 180 L255 177 M350 170 L430 165" stroke="#173B38" strokeWidth="3" opacity=".5" />
              <text x="365" y="181" fill="#173B38" fontSize="10" fontWeight="bold" letterSpacing="2">ETHEREAL</text>
            </g>

            <g className="journey-destination">
              <circle cx="555" cy="100" r="32" fill="#E9AD35" opacity=".12" className="journey-glow" />
              <circle cx="555" cy="100" r="18" fill="#E9AD35" />
              <circle cx="555" cy="100" r="7" fill="#173B38" />
              <path d="M555 82 V66" stroke="#E9AD35" strokeWidth="3" strokeLinecap="round" />
              <path d="M555 66 L576 73 L555 80Z" fill="#E9AD35" />
            </g>

            <text x="65" y="292" fill="#F5F3EA" fontSize="11" letterSpacing="2" textAnchor="middle">ORIGIN</text>
            <text x="555" y="145" fill="#F5F3EA" fontSize="11" letterSpacing="2" textAnchor="middle">DESTINATION</text>
          </svg>

          <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-2 py-4">
            <div>
              <p className="text-[9px] font-bold tracking-[0.2em] text-[#E9AD35]">
                FROM COLLECTION TO ARRIVAL
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                One journey. Multiple connections.
              </p>
            </div>
            <span className="rounded-full border border-[#E9AD35]/30 bg-[#E9AD35]/10 px-3 py-2 text-[9px] font-bold tracking-wider text-[#F5D58A]">
              MOVING WHAT MATTERS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* HERO */}
      <section className="relative isolate overflow-hidden rounded-2xl bg-[#173B38] px-6 py-14 text-white sm:px-10 md:py-20 lg:px-16">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-20">
          <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-[#E9AD35]/50" />
          <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full border border-[#E9AD35]/40" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#A5B49B]/10 blur-3xl" />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative z-10 animate-rise">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E9AD35]" />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#F5F3EA]">
                CONNECTING DESTINATIONS
              </span>
            </div>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-[#E9AD35]">
              ETHEREAL LOGISTICS
            </p>

            <h1 className="max-w-xl text-5xl font-bold leading-[1.05] tracking-tight text-[#F5F3EA] sm:text-6xl lg:text-7xl">
              {company.tagline}
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-white/75 sm:text-lg">
              From local collections to international destinations, explore
              air freight, ocean freight and dependable delivery solutions.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/book" className="btn-amber">
                Get a quote <span aria-hidden="true">→</span>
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
              <span>✓ Air and ocean freight options</span>
              <span>✓ Shipment tracking</span>
            </div>
          </div>

          <div className="relative animate-fade">
            <div className="absolute inset-10 rounded-full bg-[#E9AD35]/10 blur-3xl" />
            <GlobalJourneyAnimation />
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
              TRACK YOUR SHIPMENT
            </span>
          </div>

          <form action="/track" className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              name="id"
              required
              aria-label="Tracking ID"
              placeholder="Enter your tracking ID"
              className="field min-w-0 flex-1 rounded-md"
            />
            <button type="submit" className="btn shrink-0">
              Track parcel <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="section-label">WHAT WE OFFER</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
              Shipping without borders.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-dim">
              Flexible transportation solutions for parcels, cargo and
              deliveries, wherever the journey takes them.
            </p>
          </div>
          <Link
            href="/book"
            className="font-semibold text-olive underline underline-offset-4 hover:text-[#B88A35]"
          >
            Explore shipping options →
          </Link>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="card-interactive group overflow-hidden p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-4xl font-bold text-[#D9DED5] transition-colors group-hover:text-[#E9AD35]">
                  {service.number}
                </span>
                <span className="text-3xl" aria-hidden="true">
                  {service.symbol}
                </span>
              </div>

              <p className="mt-8 text-[10px] font-bold tracking-[0.2em] text-[#B88A35]">
                {service.tag}
              </p>

              <h3 className="mt-3 text-2xl font-bold text-[#173B38]">
                {service.title}
              </h3>

              <p className="mt-3 min-h-20 leading-7 text-dim">
                {service.description}
              </p>

              <Link
                href="/book"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-[#173B38] transition-all group-hover:gap-4"
              >
                Get a quote <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
            </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#F5F3EA] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="section-label">A simpler way to ship</p>
            <h2 className="mt-3 text-4xl font-bold text-[#173B38] md:text-5xl">
              From collection to destination.
            </h2>
            <p className="mt-4 text-dim">
              A straightforward shipping experience, wherever your parcel needs to go.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <article key={step.title} className="card-interactive rounded-2xl border border-[#173B38]/10 bg-white p-7">
                <span className="text-sm font-bold text-[#D69A24]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-xl font-bold text-[#173B38]">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-dim">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBAL SHIPPING */}
      <section className="bg-[#173B38] py-24 text-[#F5F3EA]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="section-label text-[#E9AD35]">Beyond borders</p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">
              Your world is our destination.
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-white/75">
              From local deliveries to international shipping enquiries,
              Ethereal Logistics is building a simpler way to move packages
              across distances.
            </p>
            <Link href="/book" className="btn-amber mt-8 inline-flex">
              Start a shipment
            </Link>
          </div>

          <GlobalJourneyAnimation />
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="section-label">The people behind every delivery</p>
          <h2 className="mt-3 text-4xl font-bold text-[#173B38] md:text-5xl">
            Every delivery matters.
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => (
              <article key={item.src} className="group overflow-hidden rounded-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 font-semibold text-[#173B38]">{item.alt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="bg-[#E9AD35] py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div>
            <p className="font-semibold text-[#173B38]">Ready when you are</p>
            <h2 className="mt-2 text-4xl font-bold text-[#173B38] md:text-5xl">
              Let's get it moving.
            </h2>
          </div>
          <Link
            href="/book"
            className="inline-flex items-center gap-3 rounded-full bg-[#173B38] px-8 py-4 font-semibold text-white transition-transform hover:-translate-y-1"
          >
            Get a quote <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

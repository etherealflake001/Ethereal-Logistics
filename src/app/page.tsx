
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Air Freight",
    tag: "INTERNATIONAL",
    description:
      "Fast international shipping for parcels and commercial cargo. Move your shipments across borders by air.",
  },
  {
    number: "02",
    title: "Ocean Freight",
    tag: "GLOBAL CARGO",
    description:
      "A practical option for larger shipments and commercial cargo travelling between international destinations.",
  },
  {
    number: "03",
    title: "Local Delivery",
    tag: "DOMESTIC",
    description:
      "Reliable collection and delivery for documents, parcels and packages within Nigeria.",
  },
];

const steps = [
  {
    title: "Book your shipment",
    description:
      "Tell us where your package is going, provide the shipment details and request a quote.",
  },
  {
    title: "We collect and move it",
    description:
      "Our delivery process gets your shipment ready for its journey by road, air or sea.",
  },
  {
    title: "Delivered to its destination",
    description:
      "Follow your shipment's progress and stay informed as it moves towards delivery.",
  },
];

const gallery = [
  {
    src: "/images/rider-smile.jpg",
    alt: "A delivery rider ready for a shipment",
  },
  {
    src: "/images/riders-lineup.jpg",
    alt: "The delivery team",
  },
  {
    src: "/images/riders-parked.jpg",
    alt: "Delivery riders at work",
  },
  {
    src: "/images/courier-helmet.jpg",
    alt: "A courier preparing for delivery",
  },
  {
    src: "/images/parcel-handover.jpg",
    alt: "A parcel being handed over",
  },
  {
    src: "/images/rider-parking.jpg",
    alt: "A delivery rider on the move",
  },
];

function HeroTransportAnimation() {
  return (
    <div className="absolute bottom-5 left-5 right-5 z-10 rounded-2xl border border-white/20 bg-[#102D2B]/90 p-4 shadow-xl backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#E9AD35]">
            YOUR JOURNEY STARTS HERE
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            Moving without limits.
          </p>
        </div>
        <span className="rounded-full bg-[#E9AD35]/15 px-3 py-1 text-[10px] font-bold text-[#E9AD35]">
          IN MOTION
        </span>
      </div>

      <div className="relative mt-4 flex items-center justify-between">
        <div className="absolute left-3 right-3 top-1/2 border-t border-dashed border-white/30" />
        <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#173B38] text-xl">
          🚚
        </span>
        <span className="hero-transport-plane relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#173B38] text-xl">
          ✈️
        </span>
        <span className="hero-transport-ship relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#173B38] text-xl">
          🚢
        </span>
        <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E9AD35]/50 bg-[#E9AD35] text-xl">
          📍
        </span>
      </div>

      <style>{`
        .hero-transport-plane {
          animation: hero-plane 4s ease-in-out infinite;
        }

        .hero-transport-ship {
          animation: hero-ship 4s ease-in-out infinite;
        }

        @keyframes hero-plane {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-6px) rotate(-5deg); }
        }

        @keyframes hero-ship {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(4px) rotate(3deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-transport-plane,
          .hero-transport-ship {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

function GlobalJourneyAnimation() {
  return (
    <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-5 md:p-8">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-1/4 top-0 h-full border-l border-dashed border-white/40" />
        <div className="absolute left-2/4 top-0 h-full border-l border-dashed border-white/40" />
        <div className="absolute left-3/4 top-0 h-full border-l border-dashed border-white/40" />
      </div>

      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#E9AD35]">
            ETHEREAL GLOBAL NETWORK
          </span>
          <span className="rounded-full bg-[#E9AD35]/15 px-3 py-1 text-xs text-[#E9AD35]">
            IN MOTION
          </span>
        </div>

        <div className="journey-stage relative mt-8 h-64 overflow-hidden rounded-2xl bg-[#102D2B] md:h-72">
          <div className="absolute inset-x-0 bottom-0 h-20 bg-[#0B2422]" />
          <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-white/20" />

          <div className="absolute left-[8%] top-[18%] text-3xl">
            <span className="journey-parcel inline-block">📦</span>
          </div>

          <div className="journey-truck absolute left-[22%] top-[48%] text-4xl">
            🚚
          </div>

          <div className="journey-ship absolute left-[46%] top-[47%] text-5xl">
            🚢
          </div>

          <div className="journey-plane absolute left-[68%] top-[20%] text-4xl">
            ✈️
          </div>

          <div className="journey-destination absolute right-[7%] top-[46%] text-4xl">
            📍
          </div>

          <div className="absolute bottom-4 left-0 right-0 flex justify-around text-[9px] font-semibold tracking-widest text-white/50">
            <span>COLLECTION</span>
            <span>TRANSIT</span>
            <span>GLOBAL</span>
            <span>DESTINATION</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-white/5 p-3">
            <p className="text-xs text-white/50">ROAD</p>
            <p className="mt-1 font-semibold text-white">Collection</p>
          </div>
          <div className="rounded-xl bg-white/5 p-3">
            <p className="text-xs text-white/50">AIR & SEA</p>
            <p className="mt-1 font-semibold text-white">Transit</p>
          </div>
          <div className="rounded-xl bg-white/5 p-3">
            <p className="text-xs text-white/50">GLOBAL</p>
            <p className="mt-1 font-semibold text-white">Delivery</p>
          </div>
        </div>
      </div>

      <style>{`
        .journey-parcel {
          animation: parcel-drop 8s ease-in-out infinite;
        }

        .journey-truck {
          animation: truck-move 8s ease-in-out infinite;
        }

        .journey-ship {
          animation: ship-move 8s ease-in-out infinite;
        }

        .journey-plane {
          animation: plane-move 8s ease-in-out infinite;
        }

        .journey-destination {
          animation: destination-pulse 8s ease-in-out infinite;
        }

        @keyframes parcel-drop {
          0%, 5% { transform: translateY(-25px); opacity: 0; }
          12%, 80% { transform: translateY(0); opacity: 1; }
          90%, 100% { opacity: 0; }
        }

        @keyframes truck-move {
          0%, 12% { transform: translateX(-35px); opacity: 0; }
          20%, 32% { transform: translateX(0); opacity: 1; }
          40%, 100% { transform: translateX(75px); opacity: 0; }
        }

        @keyframes ship-move {
          0%, 35% { transform: translateX(-55px); opacity: 0; }
          43%, 55% { transform: translateX(0); opacity: 1; }
          65%, 100% { transform: translateX(75px); opacity: 0; }
        }

        @keyframes plane-move {
          0%, 57% { transform: translate(-65px, 20px); opacity: 0; }
          65%, 78% { transform: translate(0, 0); opacity: 1; }
          88%, 100% { transform: translate(75px, -15px); opacity: 0; }
        }

        @keyframes destination-pulse {
          0%, 80% { transform: scale(.7); opacity: .3; }
          88%, 95% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(.7); opacity: .3; }
        }

        @media (prefers-reduced-motion: reduce) {
          .journey-parcel,
          .journey-truck,
          .journey-ship,
          .journey-plane,
          .journey-destination {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#F5F3EA]">
      {/* HERO */}
      <section className="relative bg-[#F5F3EA]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-flex rounded-full border border-[#173B38]/15 px-4 py-2 text-xs font-semibold tracking-widest text-[#173B38]">
              SHIPPING WITHOUT BORDERS
            </span>

            <h1 className="mt-7 text-5xl font-bold leading-[1.05] tracking-tight text-[#173B38] md:text-7xl">
              Your destination called.
              <span className="block text-[#D69A24]">
                We don't keep it waiting.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-[#596763]">
              From local deliveries to international shipping, we help move
              your packages and cargo closer to their destination.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/book"
                className="rounded-full bg-[#173B38] px-7 py-4 font-semibold text-white shadow-lg shadow-[#173B38]/15 transition-all hover:-translate-y-1 hover:bg-[#24534E]"
              >
                Book a Shipment <span aria-hidden="true">→</span>
              </Link>

              <Link
                href="/track"
                className="rounded-full border border-[#173B38]/25 px-7 py-4 font-semibold text-[#173B38] transition-all hover:-translate-y-1 hover:bg-[#173B38]/5"
              >
                Track Shipment
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-[#173B38]/10 pt-7">
              <div>
                <p className="text-2xl font-bold text-[#173B38]">Global</p>
                <p className="mt-1 text-xs text-[#68736E]">Shipping vision</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#173B38]">Road</p>
                <p className="mt-1 text-xs text-[#68736E]">Local delivery</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#173B38]">Air & Sea</p>
                <p className="mt-1 text-xs text-[#68736E]">Freight options</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#E9AD35]/25 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl bg-[#173B38] p-5 shadow-xl md:p-7">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/rider-smile.jpg"
                  alt="Ethereal Logistics delivery team"
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              <HeroTransportAnimation />

              <div className="flex items-center justify-between gap-4 py-5">
                <div>
                  <p className="font-bold text-white">Every journey matters.</p>
                  <p className="mt-1 text-sm text-white/60">
                    Your shipment, our responsibility.
                  </p>
                </div>
                <span className="text-3xl text-[#E9AD35]">✦</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRACKING */}
      <section className="bg-[#173B38] py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 px-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold tracking-widest text-[#E9AD35]">
              SHIPMENT TRACKING
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
              Where is your package?
            </h2>
            <p className="mt-2 text-sm text-white/60">
              Enter your tracking number to check your shipment.
            </p>
          </div>

          <form
            action="/track"
            method="GET"
            className="flex w-full max-w-lg flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              name="id"
              required
              placeholder="Enter tracking number"
              className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-white outline-none placeholder:text-white/50 focus:border-[#E9AD35]"
            />
            <button
              type="submit"
              className="rounded-full bg-[#E9AD35] px-7 py-4 font-bold text-[#173B38] transition-all hover:-translate-y-1"
            >
              Track package →
            </button>
          </form>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-[#B17C17]">
                WHAT WE DO
              </p>
              <h2 className="mt-3 text-4xl font-bold text-[#173B38] md:text-5xl">
                Logistics made simpler.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-[#68736E]">
              Shipping solutions designed to help individuals and businesses
              move packages across distances.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group rounded-3xl border border-[#173B38]/10 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#D69A24]">
                    {service.number}
                  </span>
                  <span className="rounded-full bg-[#F5F3EA] px-3 py-2 text-[10px] font-bold tracking-widest text-[#173B38]">
                    {service.tag}
                  </span>
                </div>

                <h3 className="mt-10 text-2xl font-bold text-[#173B38]">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-24 leading-7 text-[#68736E]">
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
        </div>
      </section>

      {/* FEATURE */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/rider-scooter.jpg"
                alt="A delivery rider preparing for a delivery"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute bottom-5 left-5 rounded-2xl bg-[#173B38] px-5 py-4 text-white shadow-xl">
              <p className="text-sm font-bold">Moving with purpose</p>
              <p className="mt-1 text-xs text-white/60">
                Every package counts.
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-[#B17C17]">
              BUILT AROUND YOUR JOURNEY
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-[#173B38] md:text-5xl">
              More than delivery. A better way to move.
            </h2>
            <p className="mt-6 leading-8 text-[#68736E]">
              Every shipment has a destination and a reason to get there.
              We focus on making the process clearer, more convenient and
              easier to follow.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9AD35]/20 font-bold text-[#173B38]">
                  ✓
                </span>
                <div>
                  <h3 className="font-bold text-[#173B38]">
                    Convenient booking
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#68736E]">
                    Start your shipment request online.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9AD35]/20 font-bold text-[#173B38]">
                  ✓
                </span>
                <div>
                  <h3 className="font-bold text-[#173B38]">
                    Shipment visibility
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#68736E]">
                    Follow your shipment through its tracking page.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9AD35]/20 font-bold text-[#173B38]">
                  ✓
                </span>
                <div>
                  <h3 className="font-bold text-[#173B38]">
                    Multiple shipping options
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#68736E]">
                    Explore local delivery and international freight enquiries.
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/book"
              className="mt-9 inline-flex rounded-full bg-[#173B38] px-7 py-4 font-semibold text-white transition-all hover:-translate-y-1"
            >
              Book a shipment →
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#F5F3EA] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[#B17C17]">
              HOW IT WORKS
            </p>
            <h2 className="mt-3 text-4xl font-bold text-[#173B38] md:text-5xl">
              From collection to destination.
            </h2>
            <p className="mt-4 text-[#68736E]">
              A straightforward shipping experience, wherever your parcel
              needs to go.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-[#173B38]/10 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                <span className="text-sm font-bold text-[#D69A24]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-xl font-bold text-[#173B38]">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-[#68736E]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBAL SHIPPING */}
      <section className="bg-[#173B38] py-24 text-[#F5F3EA]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-[#E9AD35]">
              BEYOND BORDERS
            </p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">
              Your world is our destination.
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-white/75">
              From local deliveries to international shipping enquiries,
              Ethereal Logistics is building a simpler way to move packages
              across distances.
            </p>
            <Link
              href="/book"
              className="mt-8 inline-flex rounded-full bg-[#E9AD35] px-7 py-4 font-bold text-[#173B38] transition-all hover:-translate-y-1"
            >
              Start a shipment →
            </Link>
          </div>

          <GlobalJourneyAnimation />
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-bold tracking-[0.2em] text-[#B17C17]">
            THE PEOPLE BEHIND EVERY DELIVERY
          </p>
          <h2 className="mt-3 text-4xl font-bold text-[#173B38] md:text-5xl">
            Every delivery matters.
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => (
              <article
                key={item.src}
                className="group overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F5F3EA]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 font-semibold text-[#173B38]">
                  {item.alt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-[#F5F3EA] py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-[#B17C17]">
              THE ETHEREAL DIFFERENCE
            </p>
            <h2 className="mt-3 text-4xl font-bold text-[#173B38] md:text-5xl">
              Every package has a story.
            </h2>
            <p className="mt-5 leading-8 text-[#68736E]">
              Whether it is a personal parcel, an important document or a
              business shipment, we believe moving it should feel simple.
              Our goal is to make logistics more accessible and dependable.
            </p>
            <Link
              href="/book"
              className="mt-8 inline-flex rounded-full bg-[#173B38] px-7 py-4 font-semibold text-white transition-all hover:-translate-y-1"
            >
              Ship with us →
            </Link>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src="/images/rider-parking.jpg"
              alt="Ethereal Logistics delivery operations"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="bg-[#E9AD35] py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div>
            <p className="font-semibold text-[#173B38]">
              READY WHEN YOU ARE
            </p>
            <h2 className="mt-2 text-4xl font-bold text-[#173B38] md:text-5xl">
              Let&apos;s get it moving.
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

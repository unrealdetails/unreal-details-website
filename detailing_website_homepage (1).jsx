import React, { useState } from "react";

const bookingUrl = "https://clienthub.getjobber.com/hubs/3ff6444b-d9c3-4bb4-b0c2-f02d7c3f2512/public/requests/4733461/new";
const logoSrc = "data:image/webp;base64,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";

const contact = {
  businessName: "Unreal Details",
  tagline: "Premium Auto Care",
  phoneDisplay: "(254) 451-9988",
  phoneHref: "tel:+12544519988",
  email: "unrealdetailsbusiness@gmail.com",
  emailHref: "mailto:unrealdetailsbusiness@gmail.com",
  serviceArea: "Houston & surrounding areas",
};

const services = [
  { title: "Exterior wash", description: "A full exterior cleaning including hand wash, wheel cleaning, tire shine, window cleaning, and a detailed finish designed to restore gloss and leave the vehicle looking refreshed." },
  { title: "Interior deep clean", description: "Detailed interior cleaning focused on dust removal, wipe downs, vacuuming, cracks and crevices, and restoring the overall cleanliness of the cabin." },
  { title: "Wax protection", description: "Protective wax application designed to enhance shine while adding a layer of protection against dirt, water, and everyday contaminants." },
  { title: "Seat shampoo", description: "Fabric seat cleaning service focused on lifting dirt, stains, and buildup to leave seats looking cleaner and refreshed." },
  { title: "Leather care", description: "Leather cleaning and conditioning service designed to maintain softness, restore appearance, and protect against drying or cracking." },
  { title: "Carpet extraction", description: "Deep carpet cleaning process that helps remove trapped dirt, stains, and odors from carpets and floor mats for a cleaner interior finish." },
];

const packages = [
  { name: "Stage 1", price: "Starting at $120", text: "A complete interior and exterior detail for vehicles needing a clean, refreshed finish." },
  { name: "Stage 2", price: "Starting at $220", text: "An interior and exterior detail focused on restoring heavily used vehicles to a cleaner, refined condition." },
  { name: "Aviation and Marina", price: "Custom Quote", text: "Custom detailing solutions for aircraft, boats, and specialty vehicles requiring premium care and attention." },
];

const serviceMenu = [
  {
    number: "01",
    title: "Stage 1 Package",
    subtitle: "Complete Interior & Exterior Detail",
    description: "Designed for vehicles needing a clean, refreshed finish inside and out.",
    prices: [
      { label: "Small", amount: "$120" },
      { label: "Midsize", amount: "$150" },
      { label: "Large", amount: "$180" },
    ],
    exterior: ["Exterior wash", "Wheel cleaning", "Bug removal", "Windows cleaned", "Tire dressing"],
    interior: ["Interior wipe down", "Dust removal", "Vacuum", "Interior glass cleaning"],
  },
  {
    number: "02",
    title: "Stage 2 Package",
    subtitle: "Full Interior & Exterior Detail",
    description: "Focused on restoring heavily used vehicles to a cleaner, refined condition.",
    prices: [
      { label: "Small", amount: "$220" },
      { label: "Midsize", amount: "$250" },
      { label: "Large", amount: "$280" },
    ],
    exterior: ["2 Bucket Hand Wash", "Deep Wheel Cleaning", "Bug Removal", "Iron Fall Out Removal", "Clay Bar Treatment", "Engine Bay Wash", "Ceramic Spray Sealant", "Trim Restoration", "Ceramic Tire Dressing"],
    interior: ["Vacuum", "Plastic Wipe Down", "Steam Clean", "Interior Conditioner", "Shampoo Seats & Carpet", "Headliner Clean", "Germ/Odor Elimination"],
  },
  {
    number: "03",
    title: "STANDARD EXTERIOR",
    subtitle: "",
    description: "A maintenance exterior detail for vehicles needing a clean exterior finish and quick protection.",
    prices: [
      { label: "Small", amount: "$80" },
      { label: "Midsize", amount: "$95" },
      { label: "Large", amount: "$110" },
    ],
    exterior: ["Hand Wash", "Wheel Cleaning", "Bugs Removal", "Spray Wax", "Cleaning Windows", "Tire Shine"],
    interior: [],
  },
  {
    number: "04",
    title: "FULL EXTERIOR",
    subtitle: "",
    description: "A complete exterior-focused detail designed to restore shine, protection, and a clean finished look.",
    prices: [
      { label: "Small", amount: "$130" },
      { label: "Midsize", amount: "$145" },
      { label: "Large", amount: "$160" },
    ],
    exterior: ["Deep Hand Wash", "Deep Wheel Cleaning", "Bugs Removal", "Iron Decon Removal", "Clay Bar Treatment", "Engine Bay Detail", "Sealant Wax (3 mo)", "Trim Restoration", "Tire Shine", "Cleaning Windows"],
    interior: [],
  },
  {
    number: "05",
    title: "STANDARD INTERIOR",
    subtitle: "",
    description: "A simple interior-focused cleaning service designed to freshen up the cabin and restore a clean appearance.",
    prices: [
      { label: "Small", amount: "$90" },
      { label: "Midsize", amount: "$105" },
      { label: "Large", amount: "$120" },
    ],
    exterior: [],
    interior: ["Clean/Wipe Down All Surfaces", "Dust & Vacuum", "Clean Windows"],
  },
  {
    number: "06",
    title: "FULL INTERIOR",
    subtitle: "",
    description: "A deep interior restoration service focused on sanitizing, conditioning, and restoring the interior to a premium clean finish.",
    prices: [
      { label: "Small", amount: "$140" },
      { label: "Midsize", amount: "$155" },
      { label: "Large", amount: "$170" },
    ],
    exterior: [],
    interior: ["Deep Plastic Steam Clean", "Leather, Plastic, Vinyl Protection", "Shampoo Seats & Carpet", "Headliner Gentle Clean", "Germ/Odor Elimination", "Clean Windows"],
  },
  {
    number: "07",
    title: "AVIATION & MARINA",
    subtitle: "",
    description: "Premium detailing services tailored for aircraft, boats, jet skis, and specialty vehicles requiring custom care and attention.",
    prices: [
      { label: "Custom", amount: "Get A Quote" },
    ],
    exterior: [
      "Aircraft Exterior Cleaning",
      "Boat & Watercraft Wash",
      "Oxidation Removal",
      "Metal & Chrome Polishing",
      "Marine Surface Protection",
      "Interior Cabin Detailing",
      "Custom Ceramic Protection",
      "Dockside & Hangar Service",
    ],
    interior: [],
  },
];

function Logo({ size = "small" }) {
  const [imageFailed, setImageFailed] = useState(false);
  const sizeClass = size === "large" ? "h-40 w-40 md:h-52 md:w-52" : size === "medium" ? "h-24 w-24" : "h-14 w-14";
  const fallbackTextClass = size === "large" ? "text-6xl" : size === "medium" ? "text-4xl" : "text-2xl";

  return (
    <div className={`${sizeClass} flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-transparent text-black`}>
      {imageFailed ? (
        <div className={`font-black tracking-[-0.08em] ${fallbackTextClass}`}>UD</div>
      ) : (
        <img src={logoSrc} alt="Unreal Details logo" className="h-full w-full object-cover" onError={() => setImageFailed(true)} />
      )}
    </div>
  );
}

function openBookingPage() {
  window.open(bookingUrl, "_blank", "noopener,noreferrer");
}

function Button({ children, href = bookingUrl, variant = "primary", onClick }) {
  const styles = variant === "outline" ? "border border-black/20 bg-white text-black hover:bg-black hover:text-white" : "bg-black text-white hover:bg-neutral-800";
  const className = `inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold transition ${styles}`;

  if (onClick) {
    return <button type="button" onClick={onClick} className={className}>{children}</button>;
  }

  if (href === bookingUrl) {
    return <button type="button" onClick={openBookingPage} className={className}>{children}</button>;
  }

  return <a href={href} className={className}>{children}</a>;
}

function Header({ currentPage, setCurrentPage }) {
  const goHome = () => setCurrentPage("home");

  return (
    <header className="border-b border-black/10 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <button type="button" onClick={goHome} className="flex items-center gap-3 text-left">
          <Logo />
          <div>
            <p className="text-lg font-black tracking-wide">{contact.businessName}</p>
            <p className="text-xs uppercase tracking-[0.25em] text-black/50">{contact.tagline}</p>
          </div>
        </button>

        {currentPage === "home" && (
          <nav className="hidden items-center gap-8 text-base font-black text-black md:flex">
            <button type="button" onClick={goHome} className="transition hover:opacity-70">Home</button>
            <button type="button" onClick={() => setCurrentPage("services")} className="transition hover:opacity-70">Services</button>
            <a href="#contact" className="transition hover:opacity-70">Contact</a>
          </nav>
        )}

        {currentPage === "home" ? (
          <div className="flex items-center gap-4">
            <a href={contact.phoneHref} className="hidden text-sm font-black tracking-wide text-black transition hover:opacity-70 md:block">{contact.phoneDisplay}</a>
            <Button href={bookingUrl}>Book Now</Button>
          </div>
        ) : (
          <Button onClick={goHome}>Back Home</Button>
        )}
      </div>
    </header>
  );
}

function PriceBox({ prices }) {
  return (
    <div className="rounded-2xl border border-cyan-400/20 bg-[#181818] p-5 text-white">
      <p className="text-xs font-black uppercase tracking-[0.3em] text-cyan-400/80">Pricing</p>
      <div className="mt-3 space-y-3">
        {prices.map((price) => (
          <div key={`${price.label}-${price.amount}`} className="border-b border-white/10 pb-2 last:border-b-0 last:pb-0">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-white/45">{price.label}</p>
            <p className="mt-1 text-2xl font-black text-cyan-400">{price.amount}</p>
          </div>
        ))}
      </div>
      <button type="button" onClick={openBookingPage} className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-cyan-400 px-4 py-3 text-sm font-black text-black transition hover:bg-cyan-300">Book Now</button>
    </div>
  );
}

function ServiceDetailsPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-black">
      <Header currentPage="services" setCurrentPage={setCurrentPage} />
      <main className="mx-auto w-full max-w-4xl overflow-x-hidden px-4 py-10">
        <section className="mb-6 rounded-[1.5rem] border border-black/10 bg-black p-6 text-white md:p-8">
          <p className="text-sm font-black uppercase tracking-[0.35em] text-white/45">Service Menu</p>
          <h1 className="mt-3 text-3xl font-black uppercase tracking-tight md:text-5xl">Mobile Detailing</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/65">All packages are mobile. Unreal Details comes to you. Final pricing may vary depending on vehicle size, condition, and requested add-ons.</p>
        </section>

        <div className="space-y-5">
          {serviceMenu.map((item) => (
            <section key={item.number} className="rounded-[1.5rem] border border-black/10 bg-[#111111] p-5 text-white shadow-lg md:p-7">
              <div className="mb-5 border-b border-white/10 pb-5">
                <p className="text-xs font-black uppercase tracking-[0.35em] text-cyan-400/80">Service • {item.number}</p>
                <h2 className="mt-3 text-2xl font-black uppercase tracking-tight md:text-4xl">{item.title}</h2>
                {item.subtitle ? <p className="mt-1 text-sm font-black uppercase tracking-[0.25em] text-white/45">{item.subtitle}</p> : null}
                <p className="mt-4 max-w-xl text-base leading-7 text-white/60">{item.description}</p>
              </div>

              <div className="grid gap-5 md:grid-cols-[1.4fr_0.6fr]">
                <div className="space-y-6">
                  {item.exterior.length > 0 && (
                    <div>
                      <h3 className="mb-3 text-xs font-black uppercase tracking-[0.35em] text-cyan-400/80">Exterior</h3>
                      <ul className="space-y-2 text-base leading-7 text-white/80">
                        {item.exterior.map((feature) => (
                          <li key={feature} className="flex gap-3"><span className="mt-1 font-black text-cyan-400">•</span><span>{feature}</span></li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.interior.length > 0 && (
                    <div>
                      <h3 className="mb-3 text-xs font-black uppercase tracking-[0.35em] text-cyan-400/80">Interior</h3>
                      <ul className="space-y-2 text-base leading-7 text-white/80">
                        {item.interior.map((feature) => (
                          <li key={feature} className="flex gap-3"><span className="mt-1 font-black text-cyan-400">•</span><span>{feature}</span></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <PriceBox prices={item.prices} />
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

function HomePage({ setCurrentPage }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-black">
      <Header currentPage="home" setCurrentPage={setCurrentPage} />
      <main id="top" className="overflow-x-hidden">
        <section className="mx-auto max-w-5xl px-5 py-16 text-center md:py-24">
          <div className="mx-auto mb-8 flex justify-center"><Logo size="large" /></div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-black/50">Premium Auto Care</p>
          <h1 className="mx-auto max-w-6xl text-4xl font-black leading-tight tracking-[-0.04em] md:whitespace-nowrap md:text-7xl">
            Clean details. Unreal results.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-black/65">Mobile detailing for cars and luxury vehicles in the Houston area. Simple booking, clean work, and a finish that stands out.</p>
          <div className="mt-8 flex justify-center"><Button href={bookingUrl}>Book Now</Button></div>
        </section>

        <section id="services" className="border-y border-black/10 bg-neutral-100 py-14">
          <div className="mx-auto max-w-5xl px-5">
            <div className="mb-8 text-center"><p className="text-sm font-bold uppercase tracking-[0.3em] text-black/40">Services</p><h2 className="mt-3 text-3xl font-black md:text-4xl">What We Offer</h2></div>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {services.map((service) => <button type="button" key={service.title} onClick={() => setCurrentPage("services")} className="rounded-2xl border border-black bg-black p-5 text-center font-semibold text-white shadow-lg transition hover:bg-neutral-800">{service.title}</button>)}
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-5xl px-5 py-16">
          <div className="mb-8 text-center"><p className="text-sm font-bold uppercase tracking-[0.3em] text-black/40">Pricing</p><h2 className="mt-3 text-3xl font-black md:text-4xl">Packages</h2></div>
          <div className="grid gap-5 md:grid-cols-3">
            {packages.map((pkg) => (
              <div key={pkg.name} className="rounded-3xl border border-black/10 bg-white p-6 text-black shadow-lg">
                <h3 className="text-2xl font-black">{pkg.name}</h3>
                <p className="mt-2 text-xl font-black">{pkg.price}</p>
                <p className="mt-4 leading-7 text-neutral-600">{pkg.text}</p>
                <button
                  type="button"
                  onClick={() => pkg.name === "Aviation and Marina" ? openBookingPage() : setCurrentPage("services")}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-black px-5 py-3 text-sm font-bold text-white hover:bg-neutral-800"
                >
                  {pkg.name === "Aviation and Marina" ? "Get A Quote" : "Details"}
                </button>
              </div>
            ))}
          </div>
        </section>

        <div className="pb-12 text-center">
          <button
            type="button"
            onClick={openBookingPage}
            className="inline-flex items-center justify-center rounded-full bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-neutral-800"
          >
            Book Now
          </button>
        </div>

        <section id="contact" className="bg-black py-16 text-white">
          <div className="mx-auto grid max-w-5xl gap-10 px-5 md:grid-cols-2 md:items-center">
            <div><p className="text-sm font-bold uppercase tracking-[0.3em] text-white/45">Contact</p><h2 className="mt-3 text-4xl font-black md:text-5xl">Contact Unreal Details</h2><p className="mt-5 leading-8 text-white/65">Send your vehicle type, location, and a few pictures. We’ll recommend the right package and get you scheduled.</p></div>
            <div className="rounded-3xl bg-white p-6 text-black">
              <div className="mb-6"><Logo size="medium" /></div>
              <div className="space-y-4 text-black/80">
                <a href={contact.phoneHref} className="block rounded-2xl bg-black/5 p-4 hover:bg-black/10"><span className="block text-sm text-black/45">Call or text</span><span className="text-xl font-black text-black">{contact.phoneDisplay}</span></a>
                <a href={contact.emailHref} className="block rounded-2xl bg-black/5 p-4 hover:bg-black/10"><span className="block text-sm text-black/45">Email</span><span className="text-xl font-black text-black">{contact.email}</span></a>
                <div className="rounded-2xl bg-black/5 p-4"><span className="block text-sm text-black/45">Service Area</span><span className="text-xl font-black text-black">{contact.serviceArea}</span></div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-white px-5 py-8 text-center text-sm text-black/45">© 2026 {contact.businessName}. All rights reserved.</footer>
    </div>
  );
}

function runSelfTests() {
  console.assert(typeof bookingUrl === "string" && bookingUrl.includes("clienthub.getjobber.com"), "Booking URL should use the updated Jobber client hub link.");
  console.assert(typeof openBookingPage === "function", "Booking buttons should use a click handler for sandbox previews.");
  console.assert(contact.businessName === "Unreal Details", "Business name should be Unreal Details.");
  console.assert(contact.phoneHref.startsWith("tel:"), "Phone link should use tel: format.");
  console.assert(contact.emailHref.startsWith("mailto:"), "Email link should use mailto: format.");
  console.assert(Array.isArray(services) && services.length === 6, "Services should include exactly 6 items.");
  console.assert(serviceMenu.length === 7, "Service menu should include exactly 7 sections.");
  console.assert(packages.length === 3, "Home pricing should include 3 package cards.");
  console.assert(packages[2].name === "Aviation and Marina", "Third package should be Aviation and Marina.");
  console.assert(packages[2].name === "Aviation and Marina" && bookingUrl.includes("clienthub.getjobber.com"), "Aviation quote button should use the Jobber link.");
  console.assert(serviceMenu[6].prices[0].amount === "Get A Quote", "Aviation & Marina should display Get A Quote.");
  console.assert(packages.every((pkg) => pkg.name && pkg.price && pkg.text), "Every package should have a name, price, and description.");
  console.assert(packages[0].price === "Starting at $120", "Stage 1 homepage price should show starting at $120.");
  console.assert(packages[1].price === "Starting at $220", "Stage 2 homepage price should show starting at $220.");
  console.assert(serviceMenu[0].prices[0].amount === "$120", "Stage 1 small price should be $120.");
  console.assert(serviceMenu[0].prices[1].amount === "$150", "Stage 1 midsize price should be $150.");
  console.assert(serviceMenu[0].prices[2].amount === "$180", "Stage 1 large price should be $180.");
  console.assert(serviceMenu[1].prices[0].amount === "$220", "Stage 2 small price should be $220.");
  console.assert(serviceMenu[1].prices[1].amount === "$250", "Stage 2 midsize price should be $250.");
  console.assert(serviceMenu[1].prices[2].amount === "$280", "Stage 2 large price should be $280.");
  console.assert(serviceMenu[2].title === "STANDARD EXTERIOR", "Service 3 should be Standard Exterior.");
  console.assert(serviceMenu[2].prices[0].amount === "$80", "Standard exterior small price should be $80.");
  console.assert(serviceMenu[2].prices[1].amount === "$95", "Standard exterior midsize price should be $95.");
  console.assert(serviceMenu[2].prices[2].amount === "$110", "Standard exterior large price should be $110.");
  console.assert(serviceMenu[3].title === "FULL EXTERIOR", "Service 4 should be Full Exterior.");
  console.assert(serviceMenu[3].prices[0].amount === "$130", "Full exterior small price should be $130.");
  console.assert(serviceMenu[3].prices[1].amount === "$145", "Full exterior midsize price should be $145.");
  console.assert(serviceMenu[3].prices[2].amount === "$160", "Full exterior large price should be $160.");
  console.assert(serviceMenu[4].title === "STANDARD INTERIOR", "Service 5 should be Standard Interior.");
  console.assert(serviceMenu[4].prices[0].amount === "$90", "Interior standard small price should be $90.");
  console.assert(serviceMenu[4].prices[1].amount === "$105", "Interior standard midsize price should be $105.");
  console.assert(serviceMenu[4].prices[2].amount === "$120", "Interior standard large price should be $120.");
  console.assert(serviceMenu[5].title === "FULL INTERIOR", "Service 6 should be Full Interior.");
  console.assert(serviceMenu[5].prices[0].amount === "$140", "Interior full small price should be $140.");
  console.assert(serviceMenu[5].prices[1].amount === "$155", "Interior full midsize price should be $155.");
  console.assert(serviceMenu[5].prices[2].amount === "$170", "Interior full large price should be $170.");
  console.assert(serviceMenu[6].title === "AVIATION & MARINA", "Service 7 should be Aviation & Marina.");
}

runSelfTests();

export default function DetailingWebsite() {
  const [currentPage, setCurrentPage] = useState("home");
  return currentPage === "services" ? <ServiceDetailsPage setCurrentPage={setCurrentPage} /> : <HomePage setCurrentPage={setCurrentPage} />;
}

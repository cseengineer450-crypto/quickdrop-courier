
import { useState } from "react";

const demoParcels = {
  SWF1001: { status: "In Transit", location: "Dhaka Distribution Hub", receiver: "Rahman Ahmed" },
  SWF1002: { status: "Delivered", location: "Chattogram", receiver: "Sarah Ahmed" },
  SWF1003: { status: "Out for Delivery", location: "Agrabad, Chattogram", receiver: "Karim Hasan" },
};

const services = [
  {
    icon: "◷",
    title: "Same-Day Delivery",
    desc: "Urgent local documents and parcels delivered within hours across the city.",
  },
  {
    icon: "↯",
    title: "Express Parcel",
    desc: "Priority domestic shipping with door-to-door handling and shipment updates.",
  },
  {
    icon: "◎",
    title: "International Shipping",
    desc: "Convenient air and sea shipping solutions for international destinations.",
  },
  {
    icon: "▣",
    title: "Business Logistics",
    desc: "Dedicated delivery and logistics solutions for growing businesses.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tracking, setTracking] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [zone, setZone] = useState("local");
  const [weight, setWeight] = useState(2.5);
  const [speed, setSpeed] = useState("express");
  const [booking, setBooking] = useState({
    sender: "",
    receiver: "",
    pickup: "",
    delivery: "",
    weight: "",
    type: "Express Parcel",
  });
  const [newBooking, setNewBooking] = useState(null);

  const baseRates = { local: 60, domestic: 120, international: 900 };
  const multipliers = { standard: 1, express: 1.5, overnight: 2 };
  const rate = baseRates[zone] + Math.max(0, weight - 1) * (zone === "international" ? 180 : 20);
  const total = Math.round(rate * multipliers[speed]);

  function trackParcel(id = tracking) {
    const key = id.trim().toUpperCase();
    setTracking(key);
    setError("");
    setResult(null);

    if (demoParcels[key]) {
      setResult({ ...demoParcels[key], id: key });
    } else {
      setError("Tracking ID not found. Please check your ID or try a demo ID.");
    }
  }

  function submitBooking(e) {
    e.preventDefault();
    const id = "SWF" + Math.floor(1000 + Math.random() * 9000);
    setNewBooking(id);
    setBooking({
      sender: "",
      receiver: "",
      pickup: "",
      delivery: "",
      weight: "",
      type: "Express Parcel",
    });
  }

  const navLinks = [
    ["Home", "#home"],
    ["Track Package", "#track"],
    ["Services", "#services"],
    ["Rate Calculator", "#calculator"],
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 bg-[#0B192C]/95 backdrop-blur-md border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center justify-between h-20">

            <a href="#home" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-amber-500 flex items-center justify-center text-[#060E1A] text-2xl font-black">
                ↯
              </div>
              <div>
                <div className="text-xl font-extrabold text-white">
                  Swift<span className="text-amber-500">Drop</span>
                </div>
                <div className="text-[10px] tracking-[3px] uppercase text-slate-400">
                  Courier Services
                </div>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map(([name, link]) => (
                <a key={name} href={link} className="text-sm text-slate-200 hover:text-amber-400 transition">
                  {name}
                </a>
              ))}
              <a href="#pickup" className="bg-amber-500 hover:bg-amber-400 text-[#060E1A] font-bold px-5 py-3 rounded-xl transition">
                Book a Pickup
              </a>
            </nav>

            <button
              className="md:hidden text-white text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-[#132743] p-5 space-y-4">
            {navLinks.map(([name, link]) => (
              <a key={name} href={link} onClick={() => setMenuOpen(false)} className="block text-white">
                {name}
              </a>
            ))}
            <a href="#pickup" onClick={() => setMenuOpen(false)} className="block text-amber-400 font-bold">
              Book a Pickup
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden bg-[#0B192C]">
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(#F59E0B 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-14 items-center">

          <div className="lg:col-span-7 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-2 rounded-full text-amber-400 text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              Fast & Secure Courier Services
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mt-7">
              Delivering Your Packages{" "}
              <span className="text-amber-500">Faster Than Ever</span>
            </h1>

            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              From same-day city delivery to nationwide shipping,
              SwiftDrop makes every shipment simple, secure and reliable.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                trackParcel();
                document.getElementById("track")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-8 max-w-xl mx-auto lg:mx-0 flex flex-col sm:flex-row gap-3 bg-white/10 p-2 rounded-2xl border border-white/15"
            >
              <input
                value={tracking}
                onChange={(e) => setTracking(e.target.value)}
                placeholder="Enter Tracking ID (e.g. SWF1001)"
                className="flex-1 min-w-0 px-4 py-3.5 rounded-xl bg-white text-slate-900 outline-none"
              />
              <button className="px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#060E1A] font-bold">
                Track Now →
              </button>
            </form>

            <div className="mt-6 flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-slate-300">
              <a href="#pickup" className="font-bold text-white hover:text-amber-400">Book a Pickup →</a>
              <span className="text-slate-600">|</span>
              <span>Demo IDs:</span>
              {Object.keys(demoParcels).map(id => (
                <button key={id} onClick={() => trackParcel(id)} className="text-amber-400 font-mono hover:underline">
                  {id}
                </button>
              ))}
            </div>
          </div>

          {/* STATS CARD */}
          <div className="lg:col-span-5">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
              <div className="mb-6">
                <img
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900"
                  alt="Courier delivery truck"
                  className="w-full h-48 object-cover rounded-2xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  ["99.4%", "On-Time Delivery"],
                  ["120+", "Cities Covered"],
                  ["50K+", "Monthly Parcels"],
                  ["24/7", "Customer Support"],
                ].map(([value, label]) => (
                  <div key={label} className="bg-[#132743]/90 border border-white/5 rounded-2xl p-5">
                    <div className="text-3xl font-extrabold text-amber-500">{value}</div>
                    <div className="mt-2 text-sm text-slate-300">{label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
                <span className="text-2xl text-emerald-400">✓</span>
                <div className="text-sm text-slate-200">
                  <strong className="text-white block">Secure Parcel Handling</strong>
                  Convenient shipment updates and tracking.
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* TRACKING */}
      <section id="track" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-amber-600 font-bold text-sm uppercase tracking-wider">Real-Time Updates</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B192C]">Track Your Package</h2>
            <p className="mt-3 text-slate-600">Enter your SwiftDrop tracking number to check your parcel status.</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); trackParcel(); }}
            className="flex flex-col sm:flex-row gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
            <input
              value={tracking}
              onChange={(e) => setTracking(e.target.value)}
              placeholder="Enter Tracking ID (SWF1001)"
              className="flex-1 min-w-0 px-4 py-3.5 rounded-xl border border-slate-300 bg-white outline-none focus:ring-2 focus:ring-amber-500 font-mono"
            />
            <button className="px-8 py-3.5 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-white font-semibold">
              Track Shipment
            </button>
          </form>

          <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
            <span>Demo IDs:</span>
            {Object.keys(demoParcels).map(id => (
              <button key={id} onClick={() => trackParcel(id)} className="px-3 py-1.5 bg-white border rounded-lg hover:border-amber-500">
                {id}
              </button>
            ))}
          </div>

          {error && <p className="mt-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl">{error}</p>}

          {result && (
            <div className="mt-8 border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500">TRACKING NUMBER</p>
                  <h3 className="text-xl font-bold font-mono text-[#0B192C]">{result.id}</h3>
                </div>
                <span className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-bold">{result.status}</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-5 mt-6">
                <div><p className="text-sm text-slate-500">Current Location</p><p className="font-semibold">{result.location}</p></div>
                <div><p className="text-sm text-slate-500">Receiver</p><p className="font-semibold">{result.receiver}</p></div>
              </div>
              <p className="text-xs text-slate-400 mt-5">Demo tracking data only. Live tracking will be connected to MongoDB later.</p>
            </div>
          )}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-amber-600 font-bold text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B192C]">Courier Services Built Around You</h2>
            <p className="mt-3 text-slate-600">Reliable delivery solutions for individuals, online sellers and businesses.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(service => (
              <div key={service.title} className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center text-3xl mb-5 group-hover:bg-amber-500 group-hover:text-white transition">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-[#0B192C] mb-2">{service.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RATE CALCULATOR */}
      <section id="calculator" className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-amber-600 font-bold text-sm uppercase tracking-wider">Instant Estimate</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B192C]">Shipping Rate Calculator</h2>
            <p className="mt-3 text-slate-600 mb-8">Estimate delivery costs based on destination, parcel weight and delivery speed.</p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Destination Type</label>
                <select value={zone} onChange={e => setZone(e.target.value)} className="w-full p-3.5 rounded-xl border border-slate-300 bg-slate-50">
                  <option value="local">Local (Same City)</option>
                  <option value="domestic">Domestic (Nationwide)</option>
                  <option value="international">International</option>
                </select>
              </div>

              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-sm font-semibold">Package Weight</label>
                  <span className="text-amber-600 font-bold">{weight} kg</span>
                </div>
                <input type="range" min="0.5" max="50" step="0.5" value={weight} onChange={e => setWeight(Number(e.target.value))} className="w-full accent-amber-500" />
                <div className="flex justify-between text-xs text-slate-400"><span>0.5 kg</span><span>50 kg</span></div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3">Delivery Speed</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    ["standard", "Standard", "3–5 Days"],
                    ["express", "Express", "1–2 Days"],
                    ["overnight", "Overnight", "Next Morning"],
                  ].map(([value, label, eta]) => (
                    <button type="button" key={value} onClick={() => setSpeed(value)}
                      className={`p-3 rounded-xl border text-sm font-semibold transition ${speed === value ? "border-amber-500 bg-amber-50 text-[#0B192C]" : "border-slate-300"}`}>
                      {label}<span className="block text-xs font-normal text-slate-500 mt-1">{eta}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#0B192C] text-white rounded-3xl p-8 shadow-2xl">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-400">Estimated Shipping Cost</h3>
              <div className="mt-4 text-5xl font-extrabold">৳{total.toLocaleString("en-BD")}</div>
              <p className="mt-2 text-xs text-slate-400">Estimated delivery: {speed === "standard" ? "3–5" : speed === "express" ? "1–2" : "Next"} business days</p>
              <div className="mt-6 pt-6 border-t border-white/10 space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-slate-400">Base Rate</span><span>৳{baseRates[zone]}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Weight & Speed</span><span>৳{total - baseRates[zone]}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Multiplier</span><span className="text-amber-400">{multipliers[speed]}x</span></div>
              </div>
              <a href="#pickup" className="mt-8 block text-center w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B192C] font-bold">
                Proceed to Book Pickup →
              </a>
              <p className="text-xs text-slate-400 mt-4">Illustrative rates for this project demo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BOOK PICKUP */}
      <section id="pickup" className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber-600 font-bold text-sm uppercase tracking-wider">Schedule Now</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0B192C]">Book a Pickup</h2>
            <p className="mt-3 text-slate-600">Provide your shipment details to schedule a pickup.</p>
          </div>

          <form onSubmit={submitBooking} className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-slate-200 space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                ["sender", "Sender Name", "Your name"],
                ["receiver", "Receiver Name", "Receiver name"],
                ["pickup", "Pickup Address", "e.g. Agrabad, Chattogram"],
                ["delivery", "Delivery Address", "e.g. Banani, Dhaka"],
              ].map(([key, label, placeholder]) => (
                <div key={key}>
                  <label className="block text-sm font-semibold mb-2">{label} *</label>
                  <input required value={booking[key]} onChange={e => setBooking({ ...booking, [key]: e.target.value })} placeholder={placeholder} className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-amber-500" />
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Package Weight (kg) *</label>
                <input required type="number" min="0.1" step="0.1" value={booking.weight} onChange={e => setBooking({ ...booking, weight: e.target.value })} placeholder="e.g. 2.5" className="w-full px-4 py-3 rounded-xl border border-slate-300" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Delivery Type *</label>
                <select value={booking.type} onChange={e => setBooking({ ...booking, type: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white">
                  <option>Same-Day Delivery</option>
                  <option>Express Parcel</option>
                  <option>International Shipping</option>
                  <option>Bulk Logistics</option>
                </select>
              </div>
            </div>

            <button className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B192C] font-bold text-lg shadow-lg transition">
              Confirm & Schedule Pickup →
            </button>
            <p className="text-xs text-slate-400 text-center">Demo booking only. Database integration comes next.</p>
          </form>
        </div>
      </section>

      {/* BOOKING MODAL */}
      {newBooking && (
        <div className="fixed inset-0 z-[60] bg-[#060E1A]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 text-center shadow-2xl">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full mx-auto flex items-center justify-center text-3xl">✓</div>
            <h3 className="text-2xl font-extrabold text-[#0B192C] mt-5">Pickup Scheduled!</h3>
            <p className="text-sm text-slate-600 mt-3">Your demo booking has been created. Save this tracking ID:</p>
            <div className="my-6 bg-slate-100 rounded-2xl p-5">
              <p className="text-xs text-slate-500 uppercase">Tracking ID</p>
              <p className="text-3xl font-mono font-extrabold text-[#0B192C] mt-2">{newBooking}</p>
            </div>
            <button onClick={() => { setNewBooking(null); setTracking(newBooking); document.getElementById("track")?.scrollIntoView({ behavior: "smooth" }); }} className="w-full py-3 rounded-xl bg-amber-500 font-bold">
              Track Now
            </button>
            <button onClick={() => setNewBooking(null)} className="w-full py-3 mt-2 rounded-xl bg-slate-100 font-semibold">
              Close
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-[#060E1A] text-slate-300 pt-16 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <div className="text-2xl font-extrabold text-white">Swift<span className="text-amber-500">Drop</span></div>
              <p className="text-sm text-slate-400 mt-4 leading-7">Fast, secure and transparent courier delivery solutions for people and businesses.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <div className="space-y-3 text-sm">
                <a href="#home" className="block hover:text-amber-400">Home</a>
                <a href="#track" className="block hover:text-amber-400">Track Package</a>
                <a href="#services" className="block hover:text-amber-400">Services</a>
                <a href="#calculator" className="block hover:text-amber-400">Rate Calculator</a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Our Services</h4>
              <div className="space-y-3 text-sm text-slate-400">
                <p>Same-Day Delivery</p><p>Express Parcel</p><p>International Shipping</p><p>Business Logistics</p>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact Us</h4>
              <div className="space-y-3 text-sm text-slate-400">
                <p>Bangladesh</p><p>support@swiftdrop.example</p><p>+880 1XXXXXXXXX</p>
              </div>
            </div>
          </div>
          <div className="pt-8 text-center text-xs text-slate-500">
            © 2026 SwiftDrop Courier. Demo project.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

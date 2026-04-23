import React from 'react';
import heroImg from './assets/yellow_chicks.jpeg';

// Sere Innovations - Frontend Task for NayaGrowth
const App = () => {
  return (
    <div className="font-sans text-slate-800 bg-[#FAF9F6] scroll-smooth overflow-hidden">

      {/* Navigation */}
      <nav className="w-full px-6 py-6 md:px-12 lg:px-20 flex justify-between items-center bg-[#FAF9F6] z-50">
        <div className="flex items-center gap-2">
          {/* Simple Leaf Icon */}
          <svg className="w-8 h-8 text-[#2D5A27]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17 5.98c-3.14-2.82-7.58-1.57-9.58 1.4-1.92 2.85-2.07 6.85-2.05 9.77a1 1 0 001.62.78c1.69-1.29 4.31-2.99 7.73-2.99h.28c2.97 0 5.46-2.14 5.9-5.07.45-2.97-1-5.74-3.9-3.89z" />
          </svg>
          <div className="text-2xl font-black text-[#2D5A27] tracking-tight">Sere</div>
        </div>
        <a href="#inquiry" className="hidden md:flex border-2 border-[#2D5A27] text-[#2D5A27] px-6 py-2.5 rounded-full font-bold hover:bg-[#2D5A27] hover:text-white transition-all active:scale-95">
          Get Started
        </a>
      </nav>

      {/* Hero Section */}
      <header className="relative px-6 md:px-12 lg:px-20 pt-12 pb-24 md:pt-20 md:pb-32 flex flex-col justify-center border-b border-stone-200 bg-white">
        <div className="max-w-4xl z-10 relative">
          <div className="inline-block bg-orange-100 text-orange-800 font-bold px-4 py-1.5 rounded-full text-sm mb-6 border border-orange-200">
            Smart Poultry Solutions
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
            Helping farmers hatch <br className="hidden md:block" />
            <span className="text-[#2D5A27]">their own future.</span>
          </h1>
          <p className="text-lg md:text-2xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
            Take control of your poultry farm with our affordable, smart incubation systems. Simple to use, built for real results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#inquiry" className="bg-[#2D5A27] text-white px-8 py-4 rounded-xl font-bold text-lg text-center shadow-lg shadow-green-900/20 hover:-translate-y-1 active:scale-95 transition-all">
              Request a Demo
            </a>
            <a href="#features" className="bg-stone-100 border border-stone-200 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg text-center hover:bg-stone-200 active:scale-95 transition-all">
              View Features
            </a>
          </div>
        </div>
        {/* Decorative Background Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-green-50 to-transparent opacity-60 z-0 pointer-events-none rounded-bl-full"></div>
      </header>

      {/* Problem Section */}
      <section id="problem" className="py-20 md:py-28 px-6 md:px-12 lg:px-20 bg-[#FAF9F6]">
        <div className="max-w-3xl mb-12 md:mb-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-orange-600 mb-3">The Challenge</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">Small poultry farmers face a hidden barrier to growth.</h3>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          {[
            { title: "High Costs", desc: "Constant dependence on external hatcheries drains your daily profit." },
            { title: "No Control", desc: "Waiting for others means losing valuable time and control over cycles." },
            { title: "Tech Complexity", desc: "Most machines are too complicated or too expensive for local farms." }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center font-bold text-xl mb-6">
                0{i + 1}
              </div>
              <h4 className="text-2xl font-bold mb-3 text-slate-900">{item.title}</h4>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 md:py-28 px-6 md:px-12 lg:px-20 bg-white">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 leading-tight">Your farm,<br /> your rules.</h2>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8">
              Sere Innovations provides smart incubation systems that are practical and grounded. We make technology accessible at the grassroots level, empowering you to thrive.
            </p>
            <blockquote className="bg-[#FAF9F6] p-6 rounded-r-2xl border-l-4 border-[#2D5A27]">
              <p className="text-lg text-slate-800 font-medium italic">
                "We don't just sell machines; we increase farmer independence."
              </p>
            </blockquote>
          </div>
          <div className="w-full lg:w-1/2 aspect-video lg:aspect-square bg-stone-100 rounded-3xl flex flex-col items-center justify-center border-2 border-dashed border-stone-300 relative overflow-hidden group">

            <div className="w-full lg:w-1/2 aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-stone-200/50 border border-stone-100">
              <img src={heroImg} alt="Yellow chicks in a farm" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-in-out" /></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-28 px-6 md:px-12 lg:px-20 bg-[#2D5A27] text-white">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Smart Tech, Simple Usage</h2>
          <p className="text-green-100 text-lg md:text-xl max-w-2xl mx-auto">Designed specifically for users without technical expertise. Plug it in, and let it work.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {[
            { t: "Temperature", d: "Maintains the perfect warmth automatically." },
            { t: "Humidity", d: "Ensures ideal moisture for healthy chicks." },
            { t: "Auto Turning", d: "No manual work needed; machine does it for you." },
            { t: "Affordability", d: "Priced around ₹10,000 for quick ROI." }
          ].map((feat, i) => (
            <div key={i} className="bg-green-800/40 p-8 rounded-2xl border border-green-700/50 hover:bg-green-800 transition-colors">
              <div className="w-10 h-10 bg-green-700 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-green-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h4 className="text-xl font-bold mb-2 text-white">{feat.t}</h4>
              <p className="text-green-100/80 leading-relaxed">{feat.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Price / Target Audience Section */}
      <section className="py-20 md:py-28 px-6 md:px-12 lg:px-20 bg-[#FAF9F6]">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center bg-white p-8 md:p-12 rounded-[2rem] shadow-xl shadow-stone-200/50 border border-stone-100">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">Built from real needs.</h2>
            <p className="text-lg text-slate-600 mb-8">Our product is grounded in practical field understanding, perfectly suited for:</p>
            <ul className="space-y-4 text-slate-700 font-medium">
              <li className="flex items-center gap-3"><span className="text-[#2D5A27] text-xl">✓</span> Small poultry farmers in rural regions</li>
              <li className="flex items-center gap-3"><span className="text-[#2D5A27] text-xl">✓</span> Agri-entrepreneurs starting out</li>
              <li className="flex items-center gap-3"><span className="text-[#2D5A27] text-xl">✓</span> Rural youth looking for income sources</li>
            </ul>
          </div>
          <div className="bg-[#FAF9F6] p-10 md:p-14 rounded-3xl text-center border border-stone-200">
            <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mb-4">Starting Price</p>
            <p className="text-5xl md:text-7xl font-black text-[#2D5A27] mb-2 tracking-tighter">₹10,000</p>
            <p className="text-slate-500 mt-4 text-sm">Affordable setup. Fast returns.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="inquiry" className="py-24 md:py-32 text-center px-6 md:px-12 bg-white">
        <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">Ready to grow your farm?</h2>
        <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto">Join other farmers who are taking control and hatching their own future.</p>
        <button className="w-full sm:w-auto bg-[#2D5A27] text-white px-10 py-5 rounded-2xl text-xl font-bold shadow-xl shadow-green-900/20 hover:-translate-y-1 active:scale-95 transition-all">
          Book a Product Introduction
        </button>
      </section>

      {/* Footer */}
      <footer className="py-12 md:py-16 border-t border-stone-200 bg-[#FAF9F6] px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6 text-[#2D5A27]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17 5.98c-3.14-2.82-7.58-1.57-9.58 1.4-1.92 2.85-2.07 6.85-2.05 9.77a1 1 0 001.62.78c1.69-1.29 4.31-2.99 7.73-2.99h.28c2.97 0 5.46-2.14 5.9-5.07.45-2.97-1-5.74-3.9-3.89z" />
            </svg>
            <span className="text-xl font-black text-[#2D5A27]">Sere Innovations</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-slate-600 font-medium">
            <span>📍 Cheyyar, Tamil Nadu</span>
            <span>✉️ contact@sereinnovations.com</span>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-stone-200 text-slate-400 text-sm text-center font-medium">
          © 2026 Sere Innovations. All rights reserved. Helping farmers hatch their own future.
        </div>
      </footer>

    </div>
  );
};

export default App;
import React from "react";
import { motion } from "framer-motion";
import {
  Droplets,
  Leaf,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ShoppingBag,
  Menu,
  Beaker,
  Star,
  Send,
} from "lucide-react";

const ingredients = [
  "Aqua (Water)",
  "Sodium Lauroyl Sarcosinate",
  "Cocamidopropyl Betaine",
  "Decyl Glucoside",
  "Glycerin",
  "Niacinamide",
  "Aloe Barbadensis Leaf Extract",
  "Glycyrrhiza Glabra (Licorice) Root Extract",
  "Carica Papaya (Papaya) Fruit Extract",
  "Carbomer / Xanthan Gum",
  "Phenoxyethanol (and) Ethylhexylglycerin",
  "Disodium EDTA",
  "Triethanolamine",
  "Fragrance (Parfum)",
];

const benefits = [
  {
    icon: Sparkles,
    title: "Brightens Skin",
    text: "Niacinamide helps improve dull-looking skin and supports a clear, fresh glow.",
  },
  {
    icon: Droplets,
    title: "Controls Oil",
    text: "A gentle cleansing blend helps remove excess oil without making skin feel dry.",
  },
  {
    icon: Beaker,
    title: "Refines Pores",
    text: "Deeply cleanses buildup and helps skin look smoother and more refined.",
  },
  {
    icon: Leaf,
    title: "Gentle & Safe",
    text: "Sulfate-free, paraben-free feel with aloe, licorice, papaya, and glycerin.",
  },
];

const heroBadges = ["Dermatologically Tested", "Paraben Free", "Sulfate Free"];

const galleryImages = [
  "/tryuniq-facewash.png",
  "/tryuniq-facewash-2.png",
  "/tryuniq-facewash-3.png",
];

function ProductGallery() {
  return (
    <div className="mx-auto mt-14 grid max-w-7xl gap-6 md:grid-cols-3">
      {galleryImages.map((image, index) => (
        <div
          key={image}
          className="group overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-sky-100 ring-1 ring-sky-100"
        >
          <div className="relative overflow-hidden bg-gradient-to-br from-[#eef8ff] to-[#dceffc] p-6">
            <img
              src={image}
              alt={`TRYUNIQ Facewash ${index + 1}`}
              className="h-[380px] w-full object-contain transition duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ProductImage({ className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <img
        src="/tryuniq-facewash.png"
        alt="TRYUNIQ Niacinamide Face Wash"
        className="relative z-10 mx-auto max-h-[570px] w-full max-w-[520px] object-contain drop-shadow-2xl"
        onError={(e) => {
          e.currentTarget.style.display = "none";
          e.currentTarget.nextElementSibling.style.display = "block";
        }}
      />
      <div className="hidden rounded-[3rem] bg-white/70 p-8 text-center shadow-2xl ring-1 ring-sky-100">
        <div className="mx-auto h-[440px] w-[230px] rounded-[3rem] bg-gradient-to-b from-white via-white to-sky-200 p-8 shadow-xl">
          <div className="mt-16 text-center">
            <h2 className="text-4xl font-black tracking-tight text-slate-950">TRYUNIQ</h2>
            <p className="text-xs font-bold text-slate-700">The One for Your Beauty</p>
            <div className="mx-auto my-8 h-px w-24 bg-sky-400" />
            <h3 className="text-2xl font-black text-sky-500">NIACINAMIDE</h3>
            <p className="text-lg font-bold tracking-wide text-slate-900">FACE WASH</p>
            <div className="mt-10 rounded-3xl bg-sky-100 p-5 text-sm text-slate-800">
              <p>Brightens Skin</p>
              <div className="mx-auto my-2 h-px w-20 bg-sky-400" />
              <p>Controls Oil & Refines Pores</p>
            </div>
          </div>
        </div>
        
      </div>
      <div className="absolute left-8 top-20 h-40 w-40 rounded-full bg-sky-200 blur-3xl" />
      <div className="absolute bottom-8 right-6 h-56 w-56 rounded-full bg-blue-200 blur-3xl" />
    </div>
  );
}

export default function TryuniqFacewashWebsite() {
  return (
    <main className="min-h-screen bg-white text-[#143a5a]">
      <nav className="sticky top-0 z-50 border-b border-sky-100 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="text-3xl font-black tracking-tight text-slate-950">
            TRYUNIQ
          </a>

          <div className="hidden items-center gap-9 text-sm font-bold text-[#143a5a] md:flex">
            <a href="#home" className="hover:text-sky-500">Home</a>
            <a href="#benefits" className="hover:text-sky-500">Benefits</a>
            <a href="#ingredients" className="hover:text-sky-500">Ingredients</a>
            <a href="#use" className="hover:text-sky-500">How to Use</a>
            <a href="#faq" className="hover:text-sky-500">FAQ</a>
          </div>

          <button className="hidden rounded-full bg-[#84bee8] px-7 py-3 text-sm font-black text-white shadow-lg shadow-sky-200 transition hover:-translate-y-0.5 hover:bg-[#5ba8de] md:inline-flex">
            Buy Now
          </button>

          <button className="md:hidden">
            <Menu />
          </button>
        </div>
      </nav>

      <section id="home" className="relative overflow-hidden bg-gradient-to-br from-white via-[#eef8ff] to-[#dceffc] px-5 py-16 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(132,190,232,0.45),transparent_35%),radial-gradient(circle_at_15%_80%,rgba(219,240,255,0.9),transparent_35%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[0.95fr_1.05fr]">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="mb-5 text-sm font-black uppercase tracking-[0.25em] text-[#2f78ad]">
              The One for Your Beauty
            </p>
            <h1 className="max-w-2xl text-5xl font-black leading-[0.98] tracking-tight text-[#123f67] md:text-7xl">
              Cleanse. Refresh. Unveil Your Best.
            </h1>
            <p className="mt-6 max-w-xl text-lg font-medium leading-8 text-[#335d7c]">
              TRYUNIQ Niacinamide Face Wash gently cleanses, controls oil, and helps refine pores for brighter, clearer-looking skin.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[#75b7e4] px-8 py-4 font-black text-white shadow-xl shadow-sky-200 transition hover:-translate-y-1 hover:bg-[#4ea4de]">
                <ShoppingBag size={20} /> Shop Now
              </button>
              <button className="rounded-full border border-[#75b7e4] bg-white/60 px-8 py-4 font-black text-[#245a82] transition hover:bg-white">
                Learn More
              </button>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              {heroBadges.map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-xs font-bold text-[#315f81]">
                  <ShieldCheck className="shrink-0 text-[#75b7e4]" size={24} />
                  {badge}
                </div>
              ))}
            </div>
          </motion.div>

          <ProductImage />
        </div>
      </section>

      <section className="bg-white px-5 py-10 md:py-14">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-[#2f78ad]">
            Product Gallery
          </p>
          <h2 className="mt-4 text-4xl font-black text-[#123f67] md:text-5xl">
            Premium Facewash Presentation
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg font-medium leading-8 text-[#466b86]">
            Showcase your TRYUNIQ Niacinamide Face Wash with clean, luxury-style product photography inspired by premium skincare brands.
          </p>
        </div>

        <ProductGallery />
      </section>

      <section id="benefits" className="bg-[#eef8ff] px-5 py-16">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-white/65 p-8 shadow-xl shadow-sky-100 ring-1 ring-white md:p-12">
          <div className="text-center">
            <h2 className="text-3xl font-black text-[#123f67] md:text-4xl">Why You’ll Love It</h2>
            <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-[#75b7e4]" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[1.75rem] p-6 text-center transition hover:-translate-y-1 hover:bg-white hover:shadow-lg">
                  <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#d9efff] text-[#6bb1e2]">
                    <Icon size={36} />
                  </div>
                  <h3 className="text-lg font-black text-[#123f67]">{item.title}</h3>
                  <p className="mt-3 text-sm font-medium leading-6 text-[#466b86]">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="overflow-hidden px-5 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#2f78ad]">What’s Inside</p>
            <h2 className="mt-4 max-w-xl text-4xl font-black leading-tight text-[#123f67] md:text-5xl">
              Powerful Ingredients, Gentle on Skin
            </h2>
            <div className="mt-5 h-1 w-20 rounded-full bg-[#75b7e4]" />
            <p className="mt-6 max-w-xl text-lg font-medium leading-8 text-[#466b86]">
              A perfect blend of effective actives and natural extracts to cleanse, nourish, and protect your skin.
            </p>

            <button className="mt-8 rounded-2xl bg-[#75b7e4] px-8 py-4 font-black text-white shadow-lg shadow-sky-100 transition hover:bg-[#4ea4de]">
              View Full Ingredient List
            </button>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {[
                ["Niacinamide", "Helps brighten skin and improve skin texture."],
                ["Papaya Extract", "Gently exfoliates and promotes radiant skin."],
                ["Aloe Vera Extract", "Soothes and hydrates the skin."],
                ["Glycerin", "Attracts moisture and keeps skin soft."],
                ["Licorice Root Extract", "Helps calm the skin and reduce dullness."],
              ].map(([name, text]) => (
                <div key={name} className="flex gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#e7f5ff] text-[#75b7e4] ring-1 ring-sky-100">
                    <Leaf />
                  </div>
                  <div>
                    <h3 className="font-black text-[#123f67]">{name}</h3>
                    <p className="mt-1 text-sm font-medium leading-6 text-[#466b86]">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-8 rounded-full bg-[#d9efff] blur-3xl" />
            <div className="relative mx-auto flex aspect-square max-w-[560px] items-center justify-center rounded-full bg-gradient-to-br from-[#eaf7ff] to-[#b9ddf5] p-10 shadow-2xl shadow-sky-100 ring-8 ring-white">
              <ProductImage className="scale-90" />
            </div>
          </div>
        </div>
      </section>

      <section id="ingredients" className="bg-gradient-to-br from-[#eaf7ff] to-[#d9efff] px-5 py-18 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-black text-[#123f67] md:text-4xl">Ingredient List</h2>
            <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-[#75b7e4]" />
          </div>

          <div className="mt-10 grid gap-x-12 gap-y-4 rounded-[2rem] bg-white/50 p-8 ring-1 ring-white md:grid-cols-3 md:p-10">
            {ingredients.map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm font-bold leading-6 text-[#315f81]">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[#5ba8de]" size={18} />
                {item}
              </div>
            ))}
          </div>

          <p className="mt-8 flex items-center justify-center gap-2 text-center font-bold text-[#5a87a8]">
            <Leaf size={20} /> Thoughtfully Formulated. Honestly Made.
          </p>
        </div>
      </section>

      <section id="use" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-black text-[#123f67] md:text-4xl">How to Use</h2>
            <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-[#75b7e4]" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["Step 1", "Wet your face with water and take a small amount of face wash."],
              ["Step 2", "Gently massage in circular motions for 30–60 seconds."],
              ["Step 3", "Rinse thoroughly with water and pat dry."],
            ].map(([step, text]) => (
              <div key={step} className="rounded-[2rem] bg-[#f3faff] p-8 shadow-lg shadow-sky-100 ring-1 ring-sky-100">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#75b7e4] shadow-sm">
                  <Droplets size={36} />
                </div>
                <h3 className="text-lg font-black text-[#123f67]">{step}</h3>
                <p className="mt-3 font-medium leading-7 text-[#466b86]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#75b7e4] to-[#9dcced] p-8 text-white shadow-2xl shadow-sky-200 md:grid-cols-[0.8fr_1.2fr] md:p-12">
          <div className="hidden md:block">
            <ProductImage className="scale-75" />
          </div>
          <div>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Ready for Your Best Skin?</h2>
            <p className="mt-4 max-w-2xl text-lg font-medium leading-8 text-white/90">
              Cleanse deeply, glow naturally. Try TRYUNIQ Niacinamide Face Wash today.
            </p>
            <button className="mt-7 rounded-2xl bg-white px-8 py-4 font-black text-[#3979a8] shadow-lg transition hover:-translate-y-1">
              Shop Now
            </button>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#f3faff] px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-black text-[#123f67] md:text-4xl">FAQ</h2>
          <div className="mt-10 space-y-4">
            {[
              ["Is it suitable for daily use?", "Yes, it is designed as a gentle daily face wash for morning and evening cleansing."],
              ["Is it paraben-free?", "Yes, the product communication highlights paraben-free and sulfate-free positioning."],
              ["Which skin concern is it best for?", "It is positioned for brightening, oil control, and pore-refining support."],
            ].map(([q, a]) => (
              <div key={q} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-sky-100">
                <h3 className="font-black text-[#123f67]">{q}</h3>
                <p className="mt-2 font-medium leading-7 text-[#466b86]">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-white px-5 py-12">
        <div className="mx-auto grid max-w-7xl gap-10 border-b border-sky-100 pb-10 md:grid-cols-4">
          <div>
            <h2 className="text-3xl font-black text-[#123f67]">TRYUNIQ</h2>
            <p className="text-sm font-bold text-[#466b86]">The One for Your Beauty</p>
            <p className="mt-4 text-sm font-medium leading-6 text-[#5a7890]">
              High-performance skincare powered by science and inspired by nature.
            </p>
          </div>

          <div>
            <h3 className="font-black text-[#123f67]">Quick Links</h3>
            <div className="mt-4 grid gap-2 text-sm font-medium text-[#5a7890]">
              <a href="#home">Home</a>
              <a href="#benefits">Benefits</a>
              <a href="#ingredients">Ingredients</a>
              <a href="#use">How to Use</a>
            </div>
          </div>

          <div>
            <h3 className="font-black text-[#123f67]">Help</h3>
            <div className="mt-4 grid gap-2 text-sm font-medium text-[#5a7890]">
              <a href="#">Contact Us</a>
              <a href="#">Shipping & Delivery</a>
              <a href="#">Returns & Refunds</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>

          <div>
            <h3 className="font-black text-[#123f67]">Subscribe to Our Newsletter</h3>
            <p className="mt-4 text-sm font-medium leading-6 text-[#5a7890]">Get skincare tips, exclusive offers, and more.</p>
            <div className="mt-5 flex overflow-hidden rounded-xl border border-sky-100 bg-[#f3faff]">
              <input className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none" placeholder="Enter your email" />
              <button className="bg-[#75b7e4] px-4 text-white">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
        <p className="mt-6 text-center text-sm font-medium text-[#7b9ab1]">© 2026 TRYUNIQ. All Rights Reserved.</p>
      </footer>
    </main>
  );
}

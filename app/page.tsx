"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Star,
  ChevronDown,
  Utensils,
  Wine,
  Cake,
  Users,
  Building2,
  PartyPopper,
  Leaf,
} from "lucide-react";

/* ─────────────────────── Animation Helpers ─────────────────────── */

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function OrnamentalDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-4 my-10">
      <span
        className={`h-px w-16 ${dark ? "bg-stone-600" : "bg-stone-300"}`}
      />
      <Leaf
        size={14}
        className={dark ? "text-terracotta-400" : "text-olive-500"}
      />
      <span
        className={`h-px w-16 ${dark ? "bg-stone-600" : "bg-stone-300"}`}
      />
    </div>
  );
}

/* ─────────────────────── NAVBAR ─────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Menu", href: "#menu" },
    { label: "Our Story", href: "#story" },
    { label: "Private Events", href: "#events" },
    { label: "Reservations", href: "#reservations" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream-100/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
        <a
          href="#"
          className={`font-serif text-2xl tracking-[0.15em] font-medium transition-colors duration-300 ${
            scrolled ? "text-stone-800" : "text-cream-100"
          }`}
        >
          ARTISAN EATS
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`font-sans text-sm tracking-widest uppercase transition-colors duration-300 ${
                scrolled
                  ? "text-stone-600 hover:text-stone-900"
                  : "text-cream-200 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservations"
            className="bg-olive-500 text-cream-50 px-6 py-2.5 font-sans text-xs tracking-widest uppercase transition-all duration-300 hover:bg-olive-600"
          >
            Reserve a Table
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden flex flex-col gap-1.5 ${
            scrolled ? "text-stone-800" : "text-cream-100"
          }`}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-px transition-all duration-300 ${
              scrolled ? "bg-stone-800" : "bg-cream-100"
            } ${mobileOpen ? "rotate-45 translate-y-[3.5px]" : ""}`}
          />
          <span
            className={`block w-6 h-px transition-all duration-300 ${
              scrolled ? "bg-stone-800" : "bg-cream-100"
            } ${mobileOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-px transition-all duration-300 ${
              scrolled ? "bg-stone-800" : "bg-cream-100"
            } ${mobileOpen ? "-rotate-45 -translate-y-[3.5px]" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-cream-100/98 backdrop-blur-md border-t border-stone-200 px-6 py-6 space-y-4"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block font-sans text-sm tracking-widest uppercase text-stone-700 hover:text-stone-900"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservations"
            onClick={() => setMobileOpen(false)}
            className="block text-center bg-olive-500 text-cream-50 px-6 py-2.5 font-sans text-xs tracking-widest uppercase"
          >
            Reserve a Table
          </a>
        </motion.div>
      )}
    </nav>
  );
}

/* ─────────────────────── HERO ─────────────────────── */

function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Warm dark gradient simulating food photography ambient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1410] via-[#2c1f15] to-[#1C1917]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />

      {/* Decorative botanical line accents */}
      <div className="absolute top-20 left-10 w-32 h-32 border-l border-t border-cream-500/10 rounded-tl-[60px]" />
      <div className="absolute bottom-20 right-10 w-32 h-32 border-r border-b border-cream-500/10 rounded-br-[60px]" />
      <div className="absolute top-1/4 right-20 w-px h-24 bg-gradient-to-b from-transparent via-terracotta-500/20 to-transparent hidden lg:block" />
      <div className="absolute bottom-1/4 left-20 w-px h-24 bg-gradient-to-b from-transparent via-olive-500/20 to-transparent hidden lg:block" />

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-terracotta-400 mb-6">
            Portland&apos;s Farm-to-Table Destination
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-cream-100 leading-[1.1] mb-8"
        >
          Where Every Dish
          <br />
          Tells a Story
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-sans text-lg md:text-xl text-cream-400 font-light mb-12 max-w-2xl mx-auto"
        >
          Farm-to-table dining reimagined in the heart of Portland.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#reservations" className="btn-primary">
            Reserve Your Table
          </a>
          <a href="#menu" className="btn-outline">
            View Menu
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={24} className="text-cream-400/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─────────────────────── FEATURED DISHES ─────────────────────── */

const featuredDishes = [
  {
    name: "Truffle Risotto",
    description: "Wild mushroom, aged parmesan, black truffle",
    price: "$34",
    initial: "T",
  },
  {
    name: "Pan-Seared Salmon",
    description: "Citrus glaze, roasted fennel, herb oil",
    price: "$38",
    initial: "S",
  },
  {
    name: "Wagyu Tenderloin",
    description: "Red wine reduction, root vegetables",
    price: "$56",
    initial: "W",
  },
];

function Featured() {
  return (
    <section className="py-24 md:py-32 section-padding bg-cream-100">
      <div className="max-w-6xl mx-auto">
        <FadeUp className="text-center mb-16">
          <p className="label-caps mb-4">Seasonal Highlights</p>
          <h2 className="heading-serif text-4xl md:text-5xl text-stone-800">
            Chef&apos;s Selection
          </h2>
          <OrnamentalDivider />
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-8">
          {featuredDishes.map((dish, i) => (
            <FadeUp key={dish.name} delay={i * 0.15}>
              <div className="card-light p-8 md:p-10 text-center group hover:shadow-md transition-shadow duration-500">
                {/* Decorative initial */}
                <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-olive-400/30 flex items-center justify-center">
                  <span className="font-serif text-2xl text-olive-500 font-light">
                    {dish.initial}
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-stone-800 mb-3">
                  {dish.name}
                </h3>

                <div className="w-8 h-px bg-terracotta-400 mx-auto mb-4" />

                <p className="font-sans text-sm text-stone-500 leading-relaxed mb-6">
                  {dish.description}
                </p>

                <p className="font-serif text-xl text-terracotta-500">
                  {dish.price}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── OUR STORY ─────────────────────── */

const stats = [
  { label: "Established", value: "EST. 2018" },
  { label: "Farm Partners", value: "50+" },
  { label: "Guest Rating", value: '4.9\u2605' },
  { label: "Recognition", value: "James Beard\nNominated 2024" },
];

function Story() {
  return (
    <section
      id="story"
      className="py-24 md:py-32 section-padding bg-[#1C1917] text-cream-100"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — text */}
          <FadeUp>
            <p className="label-caps text-terracotta-400 mb-4">Our Story</p>
            <h2 className="heading-serif text-4xl md:text-5xl text-cream-100 mb-8 leading-tight">
              A Passion for
              <br />
              Authentic Flavors
            </h2>
            <div className="space-y-5 font-sans text-stone-400 leading-relaxed">
              <p>
                Chef Marcus Rivera brings over 20 years of culinary experience
                to every plate at Artisan Eats. Trained in the kitchens of Lyon
                and Tokyo, he returned to the Pacific Northwest with a singular
                vision: to celebrate the extraordinary ingredients grown in our
                own backyard.
              </p>
              <p>
                Every ingredient is sourced from local farms within 50 miles of
                our kitchen. We work directly with over 50 farm partners who
                share our commitment to sustainable, regenerative agriculture.
                The result is a menu that changes with the seasons and tells the
                story of our region.
              </p>
              <p>
                From the hand-foraged mushrooms of the Cascade foothills to the
                heritage grains of the Willamette Valley, each dish is a love
                letter to Oregon&apos;s incomparable bounty.
              </p>
            </div>
          </FadeUp>

          {/* Right — stats */}
          <FadeUp delay={0.2}>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="card-dark p-8 text-center"
                >
                  <p className="font-serif text-2xl md:text-3xl text-cream-100 whitespace-pre-line leading-tight mb-2">
                    {stat.value}
                  </p>
                  <p className="font-sans text-xs tracking-widest uppercase text-stone-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 p-6 border border-stone-700 text-center">
              <p className="font-sans text-xs tracking-widest uppercase text-stone-500 mb-1">
                Guest Reviews
              </p>
              <p className="font-serif text-lg text-cream-200">
                4.9 on 2,000+ Reviews
              </p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── MENU PREVIEW ─────────────────────── */

type MenuCategory = "starters" | "mains" | "desserts";

const menuData: Record<
  MenuCategory,
  { name: string; description: string; price: string }[]
> = {
  starters: [
    {
      name: "Burrata & Heirloom Tomato",
      description: "San Marzano, basil oil, aged balsamic, sourdough crisps",
      price: "$18",
    },
    {
      name: "Foie Gras Terrine",
      description: "Sauternes gelée, brioche toast, pickled figs",
      price: "$24",
    },
    {
      name: "Lobster Bisque",
      description: "Cognac cream, chive oil, lobster claw garnish",
      price: "$16",
    },
    {
      name: "Tuna Tartare",
      description: "Sesame, avocado mousse, wonton crisps, ponzu",
      price: "$22",
    },
  ],
  mains: [
    {
      name: "Duck Confit",
      description: "Cherry gastrique, parsnip purée, braised greens",
      price: "$42",
    },
    {
      name: "Rack of Lamb",
      description: "Herb crust, pommes Anna, minted jus",
      price: "$48",
    },
    {
      name: "Halibut en Croûte",
      description: "Puff pastry, spinach, beurre blanc, asparagus",
      price: "$44",
    },
    {
      name: "Wild Mushroom Pappardelle",
      description: "Hand-cut pasta, truffle cream, pecorino, thyme",
      price: "$32",
    },
  ],
  desserts: [
    {
      name: "Crème Brûlée",
      description: "Tahitian vanilla bean, caramelized sugar, shortbread",
      price: "$14",
    },
    {
      name: "Chocolate Soufflé",
      description: "Valrhona dark chocolate, crème anglaise",
      price: "$16",
    },
    {
      name: "Panna Cotta",
      description: "Lavender-infused, Oregon berry compote",
      price: "$13",
    },
    {
      name: "Artisan Cheese Board",
      description: "Local & imported selections, honeycomb, seasonal fruit",
      price: "$22",
    },
  ],
};

const menuIcons: Record<MenuCategory, React.ReactNode> = {
  starters: <Utensils size={16} />,
  mains: <Wine size={16} />,
  desserts: <Cake size={16} />,
};

function MenuPreview() {
  const [activeTab, setActiveTab] = useState<MenuCategory>("starters");

  const tabs: { key: MenuCategory; label: string }[] = [
    { key: "starters", label: "Starters" },
    { key: "mains", label: "Mains" },
    { key: "desserts", label: "Desserts" },
  ];

  return (
    <section id="menu" className="py-24 md:py-32 section-padding bg-cream-50">
      <div className="max-w-4xl mx-auto">
        <FadeUp className="text-center mb-16">
          <p className="label-caps mb-4">The Menu</p>
          <h2 className="heading-serif text-4xl md:text-5xl text-stone-800">
            A Taste of What Awaits
          </h2>
          <OrnamentalDivider />
        </FadeUp>

        {/* Tabs */}
        <FadeUp delay={0.1}>
          <div className="flex justify-center gap-2 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-6 py-3 font-sans text-xs tracking-widest uppercase transition-all duration-300 ${
                  activeTab === tab.key
                    ? "bg-olive-500 text-cream-50"
                    : "bg-white text-stone-500 border border-stone-200 hover:border-stone-300"
                }`}
              >
                {menuIcons[tab.key]}
                {tab.label}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Menu items */}
        <FadeUp delay={0.2}>
          <div className="bg-white border border-stone-200 p-8 md:p-12 shadow-sm">
            <div className="space-y-8">
              {menuData[activeTab].map((item) => (
                <div key={item.name}>
                  <div className="flex items-baseline">
                    <h3 className="font-serif text-xl text-stone-800 shrink-0">
                      {item.name}
                    </h3>
                    <span className="menu-dots" />
                    <span className="font-serif text-lg text-terracotta-500 shrink-0">
                      {item.price}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-stone-400 mt-1.5 pl-0.5">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-stone-100 text-center">
              <p className="font-sans text-xs text-stone-400 italic">
                Menu changes seasonally. Please inform your server of any
                dietary requirements.
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ─────────────────────── PRIVATE EVENTS ─────────────────────── */

const eventTypes = [
  {
    icon: <Users size={28} />,
    title: "Intimate Dinners",
    capacity: "8 - 12 Guests",
    description:
      "An exclusive dining experience with a custom tasting menu curated by Chef Rivera for your closest companions.",
  },
  {
    icon: <Building2 size={28} />,
    title: "Corporate Events",
    capacity: "20 - 40 Guests",
    description:
      "Impress clients and colleagues with world-class cuisine in our elegantly appointed private dining room.",
  },
  {
    icon: <PartyPopper size={28} />,
    title: "Celebrations",
    capacity: "Up to 40 Guests",
    description:
      "Birthdays, anniversaries, and milestones deserve extraordinary moments. Let us create yours.",
  },
];

function PrivateEvents() {
  return (
    <section
      id="events"
      className="py-24 md:py-32 section-padding bg-[#1C1917] text-cream-100"
    >
      <div className="max-w-6xl mx-auto">
        <FadeUp className="text-center mb-16">
          <p className="label-caps text-terracotta-400 mb-4">Private Dining</p>
          <h2 className="heading-serif text-4xl md:text-5xl text-cream-100 mb-6">
            Celebrate Life&apos;s
            <br />
            Special Moments
          </h2>
          <p className="font-sans text-stone-400 max-w-2xl mx-auto leading-relaxed">
            Our private dining room accommodates up to 40 guests in an intimate,
            candle-lit setting. Every detail — from custom menus to floral
            arrangements — is tailored to your vision.
          </p>
          <OrnamentalDivider dark />
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-8">
          {eventTypes.map((event, i) => (
            <FadeUp key={event.title} delay={i * 0.15}>
              <div className="card-dark p-8 md:p-10 text-center group hover:border-stone-600 transition-colors duration-500">
                <div className="w-14 h-14 mx-auto mb-6 rounded-full border border-terracotta-500/30 flex items-center justify-center text-terracotta-400 group-hover:border-terracotta-400/50 transition-colors duration-500">
                  {event.icon}
                </div>
                <h3 className="font-serif text-2xl text-cream-100 mb-2">
                  {event.title}
                </h3>
                <p className="font-sans text-xs tracking-widest uppercase text-terracotta-400 mb-4">
                  {event.capacity}
                </p>
                <p className="font-sans text-sm text-stone-400 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.5} className="text-center mt-14">
          <a href="mailto:events@artisaneats.com" className="btn-primary">
            Inquire Now
          </a>
        </FadeUp>
      </div>
    </section>
  );
}

/* ─────────────────────── TESTIMONIALS ─────────────────────── */

const testimonials = [
  {
    quote:
      "An absolutely unforgettable evening. The truffle risotto alone is worth the trip to Portland. Every course was a masterpiece of flavor and presentation.",
    name: "Sarah Mitchell",
    context: "Anniversary Dinner",
    stars: 5,
  },
  {
    quote:
      "Chef Rivera's commitment to local sourcing shines in every bite. This is what farm-to-table dining should be — honest, elegant, and deeply satisfying.",
    name: "David Chen",
    context: "Food & Wine Magazine",
    stars: 5,
  },
  {
    quote:
      "We hosted our company dinner here and the private dining experience exceeded all expectations. Impeccable service, extraordinary food, flawless execution.",
    name: "Elena Rodriguez",
    context: "Corporate Event",
    stars: 5,
  },
];

function Testimonials() {
  return (
    <section className="py-24 md:py-32 section-padding bg-cream-100">
      <div className="max-w-6xl mx-auto">
        <FadeUp className="text-center mb-16">
          <p className="label-caps mb-4">Guest Experiences</p>
          <h2 className="heading-serif text-4xl md:text-5xl text-stone-800">
            Words from Our Table
          </h2>
          <OrnamentalDivider />
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <FadeUp key={t.name} delay={i * 0.15}>
              <div className="bg-white border border-stone-200 p-8 md:p-10 shadow-sm h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      className="fill-terracotta-400 text-terracotta-400"
                    />
                  ))}
                </div>

                <blockquote className="font-serif text-lg text-stone-700 italic leading-relaxed flex-1 mb-8">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <div className="border-t border-stone-100 pt-5">
                  <p className="font-sans text-sm font-medium text-stone-800">
                    {t.name}
                  </p>
                  <p className="font-sans text-xs text-stone-400 mt-0.5">
                    {t.context}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── RESERVATION CTA ─────────────────────── */

function ReservationCTA() {
  return (
    <section
      id="reservations"
      className="py-24 md:py-32 section-padding bg-gradient-to-br from-[#2c2418] via-[#1C1917] to-[#1a1612]"
    >
      <div className="max-w-4xl mx-auto">
        <FadeUp className="text-center mb-14">
          <p className="label-caps text-terracotta-400 mb-4">Reservations</p>
          <h2 className="heading-serif text-4xl md:text-6xl text-cream-100 mb-4">
            Your Table Awaits
          </h2>
          <p className="font-sans text-stone-400 max-w-lg mx-auto">
            Join us for an evening of exceptional cuisine and warm hospitality.
          </p>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div className="bg-stone-800/60 border border-stone-700 p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Date */}
              <div>
                <label className="block font-sans text-xs tracking-widest uppercase text-stone-400 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  className="w-full bg-stone-900/50 border border-stone-600 text-cream-200 px-4 py-3 font-sans text-sm focus:outline-none focus:border-olive-500 transition-colors"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block font-sans text-xs tracking-widest uppercase text-stone-400 mb-2">
                  Time
                </label>
                <select className="w-full bg-stone-900/50 border border-stone-600 text-cream-200 px-4 py-3 font-sans text-sm focus:outline-none focus:border-olive-500 transition-colors appearance-none">
                  <option>5:00 PM</option>
                  <option>5:30 PM</option>
                  <option>6:00 PM</option>
                  <option>6:30 PM</option>
                  <option>7:00 PM</option>
                  <option>7:30 PM</option>
                  <option>8:00 PM</option>
                  <option>8:30 PM</option>
                  <option>9:00 PM</option>
                  <option>9:30 PM</option>
                </select>
              </div>

              {/* Party Size */}
              <div>
                <label className="block font-sans text-xs tracking-widest uppercase text-stone-400 mb-2">
                  Party Size
                </label>
                <select className="w-full bg-stone-900/50 border border-stone-600 text-cream-200 px-4 py-3 font-sans text-sm focus:outline-none focus:border-olive-500 transition-colors appearance-none">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                  <option>5 Guests</option>
                  <option>6 Guests</option>
                  <option>7 Guests</option>
                  <option>8+ Guests</option>
                </select>
              </div>

              {/* Name */}
              <div>
                <label className="block font-sans text-xs tracking-widest uppercase text-stone-400 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full bg-stone-900/50 border border-stone-600 text-cream-200 px-4 py-3 font-sans text-sm placeholder:text-stone-600 focus:outline-none focus:border-olive-500 transition-colors"
                />
              </div>

              {/* Phone — full width */}
              <div className="md:col-span-2">
                <label className="block font-sans text-xs tracking-widest uppercase text-stone-400 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  placeholder="(503) 555-0000"
                  className="w-full bg-stone-900/50 border border-stone-600 text-cream-200 px-4 py-3 font-sans text-sm placeholder:text-stone-600 focus:outline-none focus:border-olive-500 transition-colors"
                />
              </div>
            </div>

            <button className="w-full btn-primary py-4 text-sm">
              Reserve Now
            </button>

            <p className="text-center mt-6 font-sans text-sm text-stone-500">
              Or call us:{" "}
              <a
                href="tel:+15035550142"
                className="text-terracotta-400 hover:text-terracotta-300 transition-colors"
              >
                (503) 555-0142
              </a>
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ─────────────────────── FOOTER ─────────────────────── */

function Footer() {
  return (
    <footer className="bg-[#141210] text-stone-400 py-16 md:py-20 section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Top — name */}
        <div className="text-center mb-14">
          <p className="font-serif text-3xl tracking-[0.15em] text-cream-200">
            ARTISAN EATS
          </p>
          <OrnamentalDivider dark />
        </div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-16">
          {/* Visit Us */}
          <div className="text-center md:text-left">
            <h4 className="font-sans text-xs tracking-widest uppercase text-cream-300 mb-5">
              Visit Us
            </h4>
            <div className="space-y-3 font-sans text-sm">
              <p className="flex items-start justify-center md:justify-start gap-2">
                <MapPin size={15} className="text-terracotta-400 mt-0.5 shrink-0" />
                847 Pearl Street
                <br />
              </p>
              <p className="ml-0 md:ml-[23px]">Portland, OR 97209</p>
              <p className="flex items-center justify-center md:justify-start gap-2 mt-4">
                <Phone size={15} className="text-terracotta-400 shrink-0" />
                <a href="tel:+15035550142" className="hover:text-cream-200 transition-colors">
                  (503) 555-0142
                </a>
              </p>
              <p className="flex items-center justify-center md:justify-start gap-2">
                <Mail size={15} className="text-terracotta-400 shrink-0" />
                <a
                  href="mailto:hello@artisaneats.com"
                  className="hover:text-cream-200 transition-colors"
                >
                  hello@artisaneats.com
                </a>
              </p>
            </div>
          </div>

          {/* Hours */}
          <div className="text-center">
            <h4 className="font-sans text-xs tracking-widest uppercase text-cream-300 mb-5">
              Hours
            </h4>
            <div className="space-y-2 font-sans text-sm">
              <div className="flex justify-between max-w-[200px] mx-auto">
                <span>Tue - Thu</span>
                <span>5 - 10 PM</span>
              </div>
              <div className="flex justify-between max-w-[200px] mx-auto">
                <span>Fri - Sat</span>
                <span>5 - 11 PM</span>
              </div>
              <div className="flex justify-between max-w-[200px] mx-auto">
                <span>Sunday</span>
                <span>5 - 9 PM</span>
              </div>
              <div className="flex justify-between max-w-[200px] mx-auto text-stone-500">
                <span>Monday</span>
                <span>Closed</span>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-stone-500">
              <Clock size={12} />
              <span>Reservations recommended</span>
            </div>
          </div>

          {/* Connect */}
          <div className="text-center md:text-right">
            <h4 className="font-sans text-xs tracking-widest uppercase text-cream-300 mb-5">
              Connect
            </h4>
            <div className="flex justify-center md:justify-end gap-4 mb-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center text-stone-400 hover:border-terracotta-400 hover:text-terracotta-400 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center text-stone-400 hover:border-terracotta-400 hover:text-terracotta-400 transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
            </div>

            {/* Newsletter */}
            <p className="font-sans text-xs text-stone-500 mb-3">
              Join our newsletter
            </p>
            <div className="flex max-w-[280px] mx-auto md:ml-auto md:mr-0">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-stone-900/50 border border-stone-700 border-r-0 text-cream-200 px-4 py-2.5 font-sans text-sm placeholder:text-stone-600 focus:outline-none focus:border-olive-500 transition-colors"
              />
              <button className="bg-olive-500 text-cream-50 px-4 py-2.5 font-sans text-xs tracking-widest uppercase hover:bg-olive-600 transition-colors shrink-0">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stone-800 pt-8 text-center">
          <p className="font-sans text-xs text-stone-600">
            &copy; 2025 Artisan Eats. Crafted with love.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────── PAGE ─────────────────────── */

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Featured />
      <Story />
      <MenuPreview />
      <PrivateEvents />
      <Testimonials />
      <ReservationCTA />
      <Footer />
    </main>
  );
}

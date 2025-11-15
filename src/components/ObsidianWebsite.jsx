import React, { useState, useEffect } from 'react';
import {
  ShoppingCart,
  Menu,
  X,
  ChevronRight,
  Star,
  Heart,
  Search,
  User,
  Instagram,
  Facebook,
  Mail
} from 'lucide-react';

const ObsidianWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedFragrance, setSelectedFragrance] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [newsletter, setNewsletter] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fragrances = [
    {
      id: 1,
      name: 'Midnight Essence',
      price: 185,
      description: 'Warm vanilla, rich tonka and smoky oud wrapped in ambered shadows.',
      notes: [
        'Top · Bergamot, Pink Pepper',
        'Heart · Vanilla Absolute, Tonka Bean',
        'Base · Oud Wood, Amber, Musk'
      ],
      image: 'bg-gradient-to-br from-[#f5f0e8] via-[#e7d6c1] to-[#c99254]',
      bestseller: true
    },
    {
      id: 2,
      name: 'Velvet Noir',
      price: 195,
      description: 'Dark chocolate, sandalwood and rare spices, smooth as velvet.',
      notes: [
        'Top · Cardamom, Saffron',
        'Heart · Dark Chocolate, Rose',
        'Base · Sandalwood, Vetiver, Patchouli'
      ],
      image: 'bg-gradient-to-br from-[#f5f0e8] via-[#e9c5c2] to-[#8e3730]',
      bestseller: false
    },
    {
      id: 3,
      name: 'Amber Reverie',
      price: 175,
      description: 'Glowing amber, honeyed resins and cinnamon-laced warmth.',
      notes: [
        'Top · Cinnamon, Clove',
        'Heart · Honey, Labdanum',
        'Base · Amber, Benzoin, Vanilla'
      ],
      image: 'bg-gradient-to-br from-[#f5f0e8] via-[#f0cda3] to-[#c57d37]',
      bestseller: true
    },
    {
      id: 4,
      name: 'Mystic Woods',
      price: 165,
      description: 'Cedar, moss and leather drifting through a dew-soaked forest.',
      notes: [
        'Top · Juniper, Sage',
        'Heart · Cedarwood, Cypress',
        'Base · Moss, Leather, Musk'
      ],
      image: 'bg-gradient-to-br from-[#f5f0e8] via-[#d6e0d1] to-[#495c49]',
      bestseller: false
    },
    {
      id: 5,
      name: 'Noir de Vanille',
      price: 180,
      description: 'Madagascar vanilla steeped in dark rum, tobacco and caramel.',
      notes: [
        'Top · Rum Absolute, Tobacco',
        'Heart · Vanilla Bourbon, Praline',
        'Base · Tonka, Benzoin, Caramel'
      ],
      image: 'bg-gradient-to-br from-[#f5f0e8] via-[#f1d4a9] to-[#d2964d]',
      bestseller: true
    },
    {
      id: 6,
      name: 'Crimson Desire',
      price: 190,
      description: 'Damask rose, black berries and soft musks, intensely addictive.',
      notes: [
        'Top · Black Currant, Raspberry',
        'Heart · Damask Rose, Jasmine',
        'Base · Patchouli, White Musk, Vanilla'
      ],
      image: 'bg-gradient-to-br from-[#f5f0e8] via-[#ecc0c4] to-[#9a2939]',
      bestseller: false
    }
  ];

  const addToCart = (fragrance) => {
    const existing = cart.find((item) => item.id === fragrance.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === fragrance.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...fragrance, quantity: 1 }]);
    }
    setShowCart(true);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, change) => {
    setCart(
      cart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + change;
            return newQty > 0 ? { ...item, quantity: newQty } : item;
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  /* ---------------- NAVIGATION ---------------- */

  const Navigation = () => (
  <nav
    className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-black/90 backdrop-blur-xl shadow-lg' : 'bg-black/40'
    }`}
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        <div className="flex items-center space-x-10">
          <button
            onClick={() => setCurrentPage('home')}
            className="text-2xl md:text-3xl font-logo tracking-[0.35em] text-white"
          >
            Obsidian
          </button>
          <div className="hidden md:flex space-x-6 text-[11px] tracking-[0.25em] uppercase">
            <button
              onClick={() => setCurrentPage('home')}
              className="text-white/80 hover:text-[#f3d0a4] transition"
            >
              Home
            </button>
            <button
              onClick={() => setCurrentPage('fragrances')}
              className="text-white/80 hover:text-[#f3d0a4] transition"
            >
              Collection
            </button>
            <button
              onClick={() => setCurrentPage('about')}
              className="text-white/80 hover:text-[#f3d0a4] transition"
            >
              Our Story
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              className="text-white/80 hover:text-[#f3d0a4] transition"
            >
              Contact
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="hidden md:inline-flex text-white/80 hover:text-[#f3d0a4] transition">
            <Search size={20} />
          </button>
          <button className="hidden md:inline-flex text-white/80 hover:text-[#f3d0a4] transition">
            <User size={20} />
          </button>
          <button
            onClick={() => setShowCart(!showCart)}
            className="relative text-white/80 hover:text-[#f3d0a4] transition"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#b91c1c] text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </div>

    {mobileMenuOpen && (
      <div className="md:hidden bg-black/95 backdrop-blur-lg border-t border-neutral-800">
        <div className="px-4 py-4 space-y-3 text-[11px] tracking-[0.25em] uppercase">
          <button
            onClick={() => {
              setCurrentPage('home');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left text-white hover:text-[#f3d0a4] transition py-2"
          >
            Home
          </button>
          <button
            onClick={() => {
              setCurrentPage('fragrances');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left text-white hover:text-[#f3d0a4] transition py-2"
          >
            Collection
          </button>
          <button
            onClick={() => {
              setCurrentPage('about');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left text-white hover:text-[#f3d0a4] transition py-2"
          >
            Our Story
          </button>
          <button
            onClick={() => {
              setCurrentPage('contact');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left text-white hover:text-[#f3d0a4] transition py-2"
          >
            Contact
          </button>
        </div>
      </div>
    )}
  </nav>
);

 
  /* ---------------- HERO BOTTLE ---------------- */

  const HeroBottle = () => (
   <div className="flex justify-end pr-6 self-center mt-8 md:mt-0">


    {/* Red hue / shadow under the bottle */}
    <div className="absolute bottom-0 w-40 h-8 rounded-full bg-[#7f1d1d]/30 blur-xl" />

    <div className="relative animate-bottle-float">
      <div className="w-48 h-72 md:w-64 md:h-96 rounded-[2.75rem] bg-gradient-to-b from-[#f8f6f3] via-[#f0ece6] to-white border border-black/5 shadow-[0_18px_40px_rgba(0,0,0,0.15)] overflow-hidden">
        {/* Liquid */}
        <div className="absolute inset-x-2 bottom-2 h-1/2 rounded-[2rem] bg-gradient-to-t from-[#b8702e] via-[#f3d0a4] to-[#fff2dd]/80 opacity-95" />
        {/* Label */}
        <div className="absolute inset-x-6 top-20 h-16 rounded-2xl border border-black/10 bg-white/70 flex flex-col items-center justify-center">
          <span className="text-[10px] tracking-[0.3em] text-[#7f1d1d] uppercase">
            Obsidian
          </span>
          <span className="font-display text-sm text-black mt-1">
            Vanilla Abyss
          </span>
        </div>
      </div>
      {/* Cap */}
      <div className="absolute -top-7 left-1/2 -translate-x-1/2">
        <div className="w-20 h-7 rounded-t-3xl bg-gradient-to-r from-white via-[#f7f2ea] to-white border border-black/10" />
      </div>
    </div>
  </div>
);


  /* ---------------- HOME PAGE ---------------- */

  const HomePage = () => (
  <div className="min-h-screen">

    {/* ---------------- HERO SECTION ---------------- */}
    <section className="relative min-h-screen bg-white flex items-center">
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-[1.2fr_0.3fr_1fr] gap-6 items-center w-full">

        {/* LEFT — TEXT */}
        <div className="space-y-6">
          <p className="tracking-[0.35em] text-sm text-[#7f1d1d] uppercase">
            Boutique Clean-Luxury Perfumery
          </p>

          <h1 className="font-display text-6xl md:text-7xl leading-[1.05] text-black">
            Fragrances<br />
            sculpted<br />
            in the quiet.
          </h1>

          <p className="text-gray-700 text-lg max-w-xl leading-relaxed">
            Obsidian is a boutique fragrance house crafting sophisticated,
            handcrafted scents from natural ingredients, blending warm vanilla,
            rich tonka, rare woods and aromatic spices into deeply sensual
            compositions.
          </p>

          <p className="text-gray-700 text-lg max-w-xl leading-relaxed">
            Born from passion and transparency, we create perfumes in small
            batches with meticulous care, honoring purity, artistry and the raw
            beauty of our materials. Each fragrance is a story — intimate,
            elegant and unforgettable.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-4 pt-4">
            <button
              onClick={() => setCurrentPage('fragrances')}
              className="px-10 py-4 bg-[#7f1d1d] text-white tracking-[0.2em] text-xs uppercase hover:bg-[#5f0f0f] transition"
            >
              Explore Collection
            </button>

            <button
              onClick={() => setCurrentPage('about')}
              className="px-10 py-4 border border-black text-black tracking-[0.2em] text-xs uppercase hover:bg-black hover:text-white transition"
            >
              Our Story
            </button>
          </div>
        </div>

        {/* EMPTY COLUMN FOR PERFECT SPACING */}
        <div className="hidden md:block"></div>

        {/* RIGHT — BOTTLE */}
        <div className="flex justify-center md:justify-start">
          <div className="relative translate-y-6">

            {/* RED SHADOW */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-10 rounded-full bg-[#7f1d1d]/30 blur-xl"></div>

            {/* BOTTLE */}
            <div className="relative w-56 h-80 md:w-72 md:h-[420px] rounded-[3rem] bg-gradient-to-b 
                            from-[#f8f6f3] via-[#f0ece6] to-white border border-black/5 
                            shadow-[0_25px_60px_rgba(0,0,0,0.15)] overflow-hidden">

              {/* Liquid */}
              <div className="absolute inset-x-3 bottom-3 h-1/2 rounded-[2rem] 
                              bg-gradient-to-t from-[#b8702e] via-[#f3d0a4] to-[#fff2dd]/80 opacity-95" />

              {/* Label */}
              <div className="absolute inset-x-10 top-24 h-20 rounded-2xl border 
                              border-black/10 bg-white/70 flex flex-col items-center justify-center shadow-sm">
                <span className="text-[10px] tracking-[0.3em] text-[#7f1d1d] uppercase">
                  Obsidian
                </span>
                <span className="font-display text-base text-black mt-1">
                  Vanilla Abyss
                </span>
              </div>
            </div>

            {/* Cap */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2">
              <div className="w-28 h-9 rounded-t-[3rem] bg-gradient-to-r 
                              from-white via-[#f7f2ea] to-white border border-black/10" />
            </div>

          </div>
        </div>

      </div>
    </section>


    {/* ---------------- FEATURED SCENTS ---------------- */}
    <div className="py-24 px-4 bg-[#f7f4f1]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-display text-center text-black mb-4 tracking-wide">
          Featured Scents
        </h2>
        <p className="text-gray-700 text-center mb-16 max-w-2xl mx-auto">
          Our most coveted fragrances, each a masterpiece of olfactory artistry.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {fragrances
            .filter((f) => f.bestseller)
            .map((fragrance) => (
              <div
                key={fragrance.id}
                className="group relative overflow-hidden bg-white border border-gray-200 hover:shadow-xl transition-all duration-500 rounded-xl"
              >
                <div className="h-80 w-full bg-white flex items-center justify-center overflow-hidden">
                  <div className="w-32 h-48 bg-gray-100 rounded-xl"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-display text-black mb-2">
                    {fragrance.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {fragrance.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl text-[#7f1d1d] font-light">
                      ${fragrance.price}
                    </span>
                    <button
                      onClick={() => setSelectedFragrance(fragrance)}
                      className="text-black hover:text-[#7f1d1d] transition text-sm tracking-wide flex items-center"
                    >
                      View Details <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>

    {/* Philosophy */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#7f1d1d] mb-4">
              Obsidian philosophy
            </p>
            <h2 className="text-3xl md:text-4xl font-display text-black mb-5">
              Clean luxury, poured in small batches.
            </h2>
            <p className="text-black/70 mb-4 leading-relaxed text-sm md:text-base">
              We craft with restraint: a short list of raw, traceable ingredients. No fillers, no
              pointless synthetics, no noise — only warm vanilla, resins, rare woods and spices,
              composed with precision.
            </p>
            <p className="text-black/70 leading-relaxed text-sm md:text-base mb-8">
              Every fragrance is blended, macerated and bottled by hand in limited runs. Obsidian is
              perfumery as ritual: slow, intentional and quietly obsessive about every detail.
            </p>
            <button
              onClick={() => setCurrentPage('about')}
              className="border border-black/15 text-black hover:bg-black hover:text-white px-9 py-3 text-[11px] tracking-[0.3em] uppercase transition-all duration-300"
            >
              Discover our story
            </button>
          </div>
          <div className="h-80 md:h-96 rounded-3xl bg-[#f5f0e8] relative overflow-hidden border border-[#e1d6c4]">
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-[#e6cfb4]/40" />
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-4 bg-[#f5f0e8]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#7f1d1d] mb-4">
            The inner circle
          </p>
          <h2 className="text-3xl font-display text-black mb-4">
            Be the first to smell what’s next.
          </h2>
          <p className="text-black/70 mb-8 text-sm md:text-base">
            Limited runs, early access drops and stories from inside the lab. No noise — just what
            truly matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              value={newsletter}
              onChange={(e) => setNewsletter(e.target.value)}
              placeholder="Your email address"
              className="flex-1 bg-white border border-[#ddcdb8] text-black px-6 py-4 text-sm focus:outline-none focus:border-[#7f1d1d]"
            />
            <button className="bg-[#7f1d1d] hover:bg-[#991b1b] text-white px-8 py-4 text-[11px] tracking-[0.3em] uppercase transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  /* ---------------- COLLECTION PAGE ---------------- */

  const FragrancesPage = () => (
    <div className="min-h-screen bg-white">
      {/* Intro */}
      <section className="pt-32 pb-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#7f1d1d] mb-4">
              Signature scents
            </p>
            <h1 className="text-4xl font-display text-black mb-4">
              The Obsidian collection.
            </h1>
            <p className="text-black/70 text-sm md:text-base leading-relaxed mb-4">
              A curated wardrobe of deep, sensual perfumes built around warm vanilla, rich tonka,
              rare woods and aromatic spices. Each scent is crafted in small batches, designed to
              feel like a private ritual rather than a shout.
            </p>
            <p className="text-black/70 text-sm md:text-base leading-relaxed">
              Choose the story that resonates with you — from amber-drenched comfort to shadowy
              woods and dark cocoa.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-sm rounded-3xl bg-[#f5f0e8] p-10 shadow-[0_18px_45px_rgba(0,0,0,0.12)] border border-[#e1d6c4]">
              <div className="flex justify-center mb-6">
                <HeroBottle />
              </div>
              <div className="text-center">
                <p className="text-[11px] tracking-[0.3em] uppercase text-[#7f1d1d] mb-1">
                  House icon
                </p>
                <p className="font-display text-lg text-black">Noir de Vanille</p>
                <p className="text-xs text-black/60 mt-2">
                  Madagascar vanilla · dark rum · tobacco · caramel
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 px-4 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-display text-black mb-2">
              Signature scents
            </h2>
            <p className="text-black/70 max-w-2xl mx-auto text-sm md:text-base">
              Each bottle is a small-batch composition, blending vanilla, tonka, woods and spices
              into smooth, long-lasting fragrances.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {fragrances.map((fragrance) => (
              <div
                key={fragrance.id}
                className="group bg-white rounded-3xl shadow-[0_18px_45px_rgba(0,0,0,0.08)] overflow-hidden border border-[#e1d6c4]"
              >
                <div className="h-64 bg-[#f1ede6] flex items-center justify-center relative overflow-hidden">
                  <div className={`w-36 h-52 rounded-[2.5rem] ${fragrance.image} shadow-2xl`} />
                  <button
                    onClick={() => toggleFavorite(fragrance.id)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-black/5 hover:bg-black/15 transition"
                  >
                    <Heart
                      size={18}
                      className={
                        favorites.includes(fragrance.id)
                          ? 'fill-[#b91c1c] text-[#b91c1c]'
                          : 'text-black/80'
                      }
                    />
                  </button>
                </div>

                <div className="px-6 py-5 flex flex-col gap-3">
                  <div>
                    <h3 className="font-display text-lg text-black mb-1">
                      {fragrance.name}
                    </h3>
                    <p className="text-sm text-black/70">
                      {fragrance.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-base text-[#7f1d1d] font-medium">
                      ${fragrance.price}
                    </span>
                    <div className="flex items-center text-xs text-black/60">
                      <Star size={14} className="fill-[#f3b96a] text-[#f3b96a] mr-1" />
                      4.9
                    </div>
                  </div>
                  <div className="flex gap-3 pt-1">
                    <button
                      onClick={() => setSelectedFragrance(fragrance)}
                      className="flex-1 border border-black/60 text-black hover:bg-black hover:text-white py-2.5 text-[11px] tracking-[0.25em] uppercase transition"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => addToCart(fragrance)}
                      className="flex-1 bg-[#7f1d1d] hover:bg-[#991b1b] text-white py-2.5 text-[11px] tracking-[0.25em] uppercase transition"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  /* ---------------- ABOUT ---------------- */

  const AboutPage = () => (
    <div className="min-h-screen pt-32 pb-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#7f1d1d] mb-3">
            Behind the bottle
          </p>
          <h1 className="text-4xl font-display text-black mb-3">Our story</h1>
          <p className="text-black/70 text-sm md:text-base max-w-3xl mx-auto">
            Obsidian is a boutique fragrance house crafting sophisticated, handcrafted scents from
            natural ingredients — a quiet rebellion against loud, disposable perfumery.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 mb-24 items-center">
          <div className="h-80 md:h-96 rounded-3xl bg-[#f5f0e8] relative overflow-hidden border border-[#e1d6c4]">
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-[#e6cfb4]/40" />
          </div>
          <div>
            <h2 className="text-2xl font-display text-black mb-4">
              Born from passion, guided by transparency.
            </h2>
            <p className="text-black/70 mb-4 leading-relaxed text-sm md:text-base">
              Obsidian began as an experiment at the intersection of obsession and honesty. We
              wanted fragrances that felt like dim light on wood, like coffee at midnight, like
              vanilla beans split open in warm hands — and we wanted to know exactly what was inside
              every bottle.
            </p>
            <p className="text-black/70 leading-relaxed text-sm md:text-base">
              We now work with a tight network of suppliers for our vanilla, tonka, resins and
              woods, blending each formula in small batches and adjusting by nose, not spreadsheet.
              If it doesn’t feel timeless on skin, it never leaves the lab.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 mb-24 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-2xl font-display text-black mb-4">
              Purity, artistry and the beauty of raw materials.
            </h2>
            <p className="text-black/70 mb-4 leading-relaxed text-sm md:text-base">
              Our formulas avoid unnecessary fillers, phthalates and heavy-handed synthetics. We
              prefer a short, poetic ingredient list over complexity for its own sake. Every note is
              there for a reason.
            </p>
            <p className="text-black/70 leading-relaxed text-sm md:text-base">
              We bottle in recyclable glass with minimal, plastic-free outer packaging, and we share
              our process openly. Clean luxury, to us, means knowing exactly what you are inviting
              onto your skin.
            </p>
          </div>
          <div className="order-1 md:order-2 h-80 md:h-96 rounded-3xl bg-[#f5f0e8] relative overflow-hidden border border-[#e1d6c4]">
            <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-[#e6cfb4]/40" />
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-display text-black mb-8">Our values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#f8f4ee] border border-[#e1d6c4] rounded-3xl p-8">
              <h3 className="text-lg font-display text-[#7f1d1d] mb-3">Natural focus</h3>
              <p className="text-black/70 text-sm leading-relaxed">
                We center our compositions on natural materials — vanilla, tonka, woods, resins,
                spices — and treat them with respect.
              </p>
            </div>
            <div className="bg-[#f8f4ee] border border-[#e1d6c4] rounded-3xl p-8">
              <h3 className="text-lg font-display text-[#7f1d1d] mb-3">
                Small-batch artistry
              </h3>
              <p className="text-black/70 text-sm leading-relaxed">
                Each batch is blended and bottled by hand, allowing us to obsess over nuance and
                balance in every single bottle.
              </p>
            </div>
            <div className="bg-[#f8f4ee] border border-[#e1d6c4] rounded-3xl p-8">
              <h3 className="text-lg font-display text-[#7f1d1d] mb-3">
                Transparent process
              </h3>
              <p className="text-black/70 text-sm leading-relaxed">
                We believe in honesty — ingredients, sourcing and process are shared with you, not
                hidden behind a label.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  /* ---------------- CONTACT ---------------- */

  const ContactPage = () => (
    <div className="min-h-screen pt-32 pb-24 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#7f1d1d] mb-3">
            Reach out
          </p>
          <h1 className="text-4xl font-display text-black mb-3">Get in touch</h1>
          <p className="text-black/70 text-sm md:text-base max-w-2xl mx-auto">
            Questions, wholesale requests or help choosing your first bottle — we’re here.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-xl font-display text-black mb-5">Send a message</h3>
            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your name"
                className="w-full bg-white border border-[#e1d6c4] text-black px-6 py-4 text-sm focus:outline-none focus:border-[#7f1d1d]"
              />
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-white border border-[#e1d6c4] text-black px-6 py-4 text-sm focus:outline-none focus:border-[#7f1d1d]"
              />
              <textarea
                placeholder="Your message"
                rows={6}
                className="w-full bg-white border border-[#e1d6c4] text-black px-6 py-4 text-sm focus:outline-none focus:border-[#7f1d1d] resize-none"
              />
              <button className="w-full bg-[#7f1d1d] hover:bg-[#991b1b] text-white py-4 text-[11px] tracking-[0.3em] uppercase transition">
                Send message
              </button>
            </form>
          </div>

          <div>
            <h3 className="text-xl font-display text-black mb-5">Contact details</h3>
            <div className="space-y-6 text-black/80 text-sm">
              <div>
                <h4 className="text-[#7f1d1d] mb-1 tracking-[0.2em] uppercase text-xs">
                  Email
                </h4>
                <p>info@obsidianfragrances.com</p>
              </div>
              <div>
                <h4 className="text-[#7f1d1d] mb-1 tracking-[0.2em] uppercase text-xs">
                  Studio
                </h4>
                <p>
                  Barcelona
                  <br />
                  Spain
                </p>
              </div>
              <div>
                <h4 className="text-[#7f1d1d] mb-1 tracking-[0.2em] uppercase text-xs">
                  Social
                </h4>
                <div className="flex space-x-3 mt-3">
                  <button className="bg-[#f5f0e8] hover:bg-[#e9ddcc] p-3 transition rounded-full">
                    <Instagram size={18} />
                  </button>
                  <button className="bg-[#f5f0e8] hover:bg-[#e9ddcc] p-3 transition rounded-full">
                    <Facebook size={18} />
                  </button>
                  <button className="bg-[#f5f0e8] hover:bg-[#e9ddcc] p-3 transition rounded-full">
                    <Mail size={18} />
                  </button>
                </div>
              </div>
              <p className="text-[#7f1d1d] text-xs mt-4">
                We typically respond within 24–48 hours, excluding weekends and launch days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  /* ---------------- MODAL ---------------- */

  const FragranceModal = () => {
    if (!selectedFragrance) return null;

    return (
      <div className="fixed inset-0 bg-black/35 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl border border-[#e1d6c4] shadow-[0_18px_60px_rgba(0,0,0,0.25)]">
          <div className="relative">
            <button
              onClick={() => setSelectedFragrance(null)}
              className="absolute top-4 right-4 z-10 bg-black/5 hover:bg-black/10 p-2 rounded-full transition"
            >
              <X size={22} className="text-black" />
            </button>

            <div className="grid md:grid-cols-2">
              <div className={`h-80 md:h-full ${selectedFragrance.image} relative`}>
                <div className="absolute inset-0 bg-white/10" />
              </div>

              <div className="p-8 md:p-10 space-y-6">
                {selectedFragrance.bestseller && (
                  <div className="inline-block bg-[#7f1d1d] text-white px-3 py-1 text-[10px] tracking-[0.3em] uppercase mb-2">
                    Bestseller
                  </div>
                )}
                <h2 className="text-3xl font-display text-black">
                  {selectedFragrance.name}
                </h2>
                <p className="text-2xl text-[#7f1d1d] font-light">
                  ${selectedFragrance.price}
                </p>
                <p className="text-black/75 text-sm md:text-base leading-relaxed">
                  {selectedFragrance.description}
                </p>

                <div>
                  <h3 className="text-sm tracking-[0.3em] uppercase text-[#7f1d1d] mb-3">
                    Fragrance notes
                  </h3>
                  <div className="space-y-2">
                    {selectedFragrance.notes.map((note, i) => (
                      <p key={i} className="text-black/80 text-sm">
                        {note}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <button
                    onClick={() => {
                      addToCart(selectedFragrance);
                      setSelectedFragrance(null);
                    }}
                    className="w-full bg-[#7f1d1d] hover:bg-[#991b1b] text-white py-3 text-[11px] tracking-[0.3em] uppercase transition"
                  >
                    Add to cart
                  </button>
                  <button
                    onClick={() => toggleFavorite(selectedFragrance.id)}
                    className="w-full border border-black/40 text-black hover:bg-black hover:text-white py-3 text-[11px] tracking-[0.3em] uppercase transition flex items-center justify-center gap-2"
                  >
                    <Heart
                      size={18}
                      className={
                        favorites.includes(selectedFragrance.id)
                          ? 'fill-current'
                          : 'stroke-current'
                      }
                    />
                    {favorites.includes(selectedFragrance.id)
                      ? 'Remove from favorites'
                      : 'Add to favorites'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /* ---------------- CART ---------------- */

  const CartSidebar = () => {
    if (!showCart) return null;

    return (
      <div className="fixed inset-0 z-50">
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setShowCart(false)}
        />
        <div className="absolute right-0 top-0 h-full w-full md:w-96 bg-white shadow-2xl border-l border-[#e1d6c4] overflow-y-auto">
          <div className="p-6 flex justify-between items-center border-b border-[#e1d6c4]">
            <div>
              <h2 className="text-xl font-display text-black mb-1">Shopping cart</h2>
              <p className="text-black/60 text-xs">
                {cart.length === 0 ? 'No items yet.' : `${cartCount} item(s) in your selection.`}
              </p>
            </div>
            <button
              onClick={() => setShowCart(false)}
              className="text-black hover:text-[#7f1d1d] transition"
            >
              <X size={22} />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {cart.length === 0 ? (
              <p className="text-black/70 text-sm">
                Your cart is empty. Explore the collection and add a fragrance that feels like you.
              </p>
            ) : (
              <>
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-start border-b border-[#e1d6c4] pb-4"
                    >
                      <div>
                        <h3 className="text-black font-display text-base">
                          {item.name}
                        </h3>
                        <p className="text-black/60 text-xs mb-2">
                          Eau de parfum · 50 ml
                        </p>
                        <div className="flex items-center space-x-3 text-xs">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-7 h-7 flex items-center justify-center border border-[#7f1d1d] text-[#7f1d1d] hover:bg-[#7f1d1d] hover:text-white transition rounded-full"
                          >
                            −
                          </button>
                          <span className="text-black w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-7 h-7 flex items-center justify-center border border-[#7f1d1d] text-[#7f1d1d] hover:bg-[#7f1d1d] hover:text-white transition rounded-full"
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-[#7f1d1d] hover:text-[#b91c1c] transition ml-2"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <div className="text-black text-sm font-light">
                        ${(item.price * item.quantity).toFixed(0)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#e1d6c4] pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-black/80">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <p className="text-black/60 text-xs">
                    Taxes and shipping are calculated at checkout.
                  </p>
                  <button className="w-full bg-[#7f1d1d] hover:bg-[#991b1b] text-white py-3 text-[11px] tracking-[0.3em] uppercase transition mt-2">
                    Proceed to checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  /* ---------------- FOOTER ---------------- */

  const Footer = () => (
    <footer className="bg-black text-white py-10 px-4 mt-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 text-sm">
        <div className="space-y-3">
          <h3 className="font-display text-lg text-white">Obsidian</h3>
          <p className="text-[#f5f0e8] text-sm">
            Boutique fragrance house crafting sophisticated, handcrafted scents from natural
            ingredients.
          </p>
        </div>
        <div>
          <h4 className="text-[11px] tracking-[0.25em] uppercase text-[#f3d0a4] mb-3">
            Explore
          </h4>
          <ul className="space-y-2 text-[#f5f0e8]">
            <li>
              <button onClick={() => setCurrentPage('fragrances')} className="hover:text-white">
                Collection
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('about')} className="hover:text-white">
                Our story
              </button>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-[11px] tracking-[0.25em] uppercase text-[#f3d0a4] mb-3">
            Support
          </h4>
          <ul className="space-y-2 text-[#f5f0e8]">
            <li>
              <button onClick={() => setCurrentPage('contact')} className="hover:text-white">
                Contact
              </button>
            </li>
            <li className="text-[#a28f7b]">Shipping · coming soon</li>
            <li className="text-[#a28f7b]">Returns · coming soon</li>
          </ul>
        </div>
        <div>
          <h4 className="text-[11px] tracking-[0.25em] uppercase text-[#f3d0a4] mb-3">
            Connect
          </h4>
          <p className="text-[#f5f0e8] text-sm mb-4">
            Subscribe to receive updates on new releases and exclusive drops.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto pt-6 mt-4 border-top border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-neutral-800">
        <p className="text-[11px] text-[#a28f7b] tracking-[0.25em] uppercase text-center md:text-left">
          © {new Date().getFullYear()} Obsidian Fragrances. All rights reserved.
        </p>
        <div className="flex items-center space-x-5 text-[11px] tracking-[0.25em] uppercase text-[#a28f7b]">
          <button className="hover:text-[#f3d0a4] transition">Privacy</button>
          <button className="hover:text-[#f3d0a4] transition">Terms</button>
          <button className="hover:text-[#f3d0a4] transition">Cookies</button>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="bg-[#faf8f6] min-h-screen text-black">
      <Navigation />
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'fragrances' && <FragrancesPage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'contact' && <ContactPage />}
      <FragranceModal />
      <CartSidebar />
      <Footer />
    </div>
  );
};

export default ObsidianWebsite;

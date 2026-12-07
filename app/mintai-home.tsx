"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { getSupabase } from "./lib/supabase";
import { useRouter } from "next/navigation";

type IconName =
  | "spark" | "search" | "user" | "cart" | "menu" | "close" | "arrow"
  | "upload" | "leaf" | "drop" | "capsule" | "report" | "calculator"
  | "bag" | "check" | "shield" | "mail" | "star" | "plus" | "sun"
  | "heart" | "clock" | "book" | "compass" | "flask" | "send";

const iconPaths: Record<IconName, ReactNode> = {
  spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
  user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 21v-1.5a7 7 0 0 1 14 0V21" /></>,
  cart: <><path d="M3 4h2l2.1 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  upload: <><path d="M12 16V4m-4 4 4-4 4 4" /><path d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" /></>,
  leaf: <><path d="M20 4c-8 0-13 3.5-13 10a6 6 0 0 0 6 6c6.5 0 7-8 7-16Z" /><path d="M4 21c2-5 6-8 11-11" /></>,
  drop: <><path d="M12 3s-6.5 7-6.5 11.4a6.5 6.5 0 0 0 13 0C18.5 10 12 3 12 3Z" /><path d="M9 15a3 3 0 0 0 3 3" /></>,
  capsule: <><path d="m8.5 4.5 11 11a4.95 4.95 0 0 1-7 7l-11-11a4.95 4.95 0 0 1 7-7Z" /><path d="m7 17 10-10" /></>,
  report: <><path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M14 3v5h5M8 13h8M8 17h5" /></>,
  calculator: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 12h1m3 0h1m3 0h.01M8 16h1m3 0h1m3 0h.01" /></>,
  bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></>,
  check: <><path d="m5 12 4 4L19 6" /></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  star: <><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  heart: <><path d="M20.8 8.8c0 5.4-8.8 11-8.8 11s-8.8-5.6-8.8-11a4.6 4.6 0 0 1 8.8-1.7 4.6 4.6 0 0 1 8.8 1.7Z" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z" /><path d="M4 16a2.5 2.5 0 0 1 2.5-2.5H20M8 7h8" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" /></>,
  flask: <><path d="M9 3h6m-5 0v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2l-5-10V3" /><path d="M8 16h8" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="M22 2 11 13" /></>,
};

function Icon({ name, className }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 24 24">{iconPaths[name]}</svg>;
}

function MintAILogo({ priority = false }: { priority?: boolean }) {
  return (
    <Image
      alt="MintAI, Powered by AI"
      className="brand-logo"
      height={800}
      priority={priority}
      src="/mintai-logo-brand.png"
      sizes="(max-width: 390px) 112px, (max-width: 720px) 120px, 144px"
      width={1600}
    />
  );
}

type Product = {
  id: string | number;
  name: string;
  price?: string | number | null;
  originalprice?: string | number | null;
  discount?: string | null;
  image?: string | null;
  link?: string | null;
  description?: string | null;
  category?: string | null;
  barcode?: string | null;
  keywords?: string[] | null;
  link_slug?: string | null;

  // Existing sample-design fields
  kind?: string;
  type?: string;
  art?: string;
  pack?: "bottle" | "jar" | "tube";
  collection?: string[];
  detail?: string;
};

type AssistantMessage = { role: "user" | "assistant"; content: string };


const quickPrompts = [
  {
    label: "Find My Product",
    icon: "search" as const,
    prompt: "Help me find the right health and beauty products based on my needs, skin type, preferences and budget."
  },
  {
    label: "Analyse Ingredients",
    icon: "flask" as const,
    prompt: "Explain the ingredients in this health or beauty product, including their benefits, uses and possible concerns."
  },
  {
    label: "Understand My Report",
    icon: "report" as const,
    prompt: "Help me understand my health report, explain abnormal values in simple language and provide general health information."
  },
  {
    label: "Explore Health Tools",
    icon: "calculator" as const,
    prompt: "Show me useful health, fitness, nutrition and beauty calculators available on MintAI."
  }
];
const categories = [
  "All",
  "Skincare",
  "Haircare",
  "Personal Care",
  "Health & Wellness",
];
const collections = ["All samples", "MintAI concepts", "Affiliate-style concepts", "Other sample concepts"];
const discoveryCards: {
  title: string;
  description: string;
  icon: IconName;
  status: "available" | "coming-soon";
  href: string;
}[] = [
    
{
  title: "Health Report Scanner",
  description: "Upload your health reports and understand important health values in simple language.",
  icon: "report",
  status: "available",
  href: "#report-scanner"
},
{
  title: "Doctors Near You",
  description: "Find and connect with doctors by specialty, location and availability.",
  icon: "search",
  status: "coming-soon",
  href: "#doctors"
},
{
  title: "Diagnostic Labs Near You",
  description: "Discover nearby diagnostic laboratories, compare test prices and book lab tests.",
  icon: "flask",
  status: "coming-soon",
  href: "#lab-tests"
},
{
  title: "Hospitals & Clinics Near You",
  description: "Explore nearby hospitals, clinics and healthcare facilities.",
  icon: "book",
  status: "coming-soon",
  href: "#hospitals"
},
{
  title: "Ambulance Services Near You",
  description: "Find nearby ambulance services for emergency transportation.",
  icon: "clock",
  status: "coming-soon",
  href: "#ambulance"
},
{
  title: "Blood Banks Near You",
  description: "Discover nearby blood banks and check blood availability.",
  icon: "drop",
  status: "available",
  href: "#blood-bank"
},
{
  title: "Store Near You",
  description: "Shop health, beauty and wellness products at MintAI Store or discover nearby medical stores and pharmacies.",
  icon: "heart",
  status: "available",
  href: "#store"
},
{
  title: "AI Health Tools",
  description: "Explore smart health, fitness, nutrition and beauty calculators.",
  icon: "compass",
  status: "available",
  href: "#tools"
},
{
  title: "Health & Beauty Blogs",
  description: "Explore helpful health, beauty and wellness guides for everyday life.",
  icon: "book",
  status: "available",
  href: "#blog"
}

  ];
const calculatorCards = [
  { title: "BMI Calculator", slug: "bmi-calculator", category: "BODY HEALTH", icon: "⚖️" as const, description: "Understand your Body Mass Index." },
  { title: "BMR Calculator", slug: "bmr-calculator", category: "NUTRITION", icon: "🔥" as const, description: "Estimate your resting energy needs." },
  { title: "Body Fat Calculator", slug: "body-fat-calculator", category: "BODY HEALTH", icon: "📊" as const, description: "Estimate your body fat percentage." },
  { title: "Calorie Calculator", slug: "calorie-calculator", category: "NUTRITION", icon: "🥗" as const, description: "Estimate your daily calorie needs." },
  { title: "Water Intake Calculator", slug: "water-intake-calculator", category: "NUTRITION", icon: "💧" as const, description: "Find your estimated daily hydration target." },
  { title: "Protein Intake Calculator", slug: "protein-intake-calculator", category: "FITNESS", icon: "💪" as const, description: "Estimate your daily protein needs." },
  { title: "Ideal Weight Calculator", slug: "ideal-weight-calculator", category: "BODY HEALTH", icon: "🎯" as const, description: "Explore an estimated healthy weight range." },
  { title: "Macro Calculator", slug: "macro-calculator", category: "NUTRITION", icon: "🍽️" as const, description: "Explore your daily macronutrient targets." },
  { title: "Waist-to-Height Ratio", slug: "waist-to-height-calculator", category: "BODY HEALTH", icon: "📏" as const, description: "Compare your waist measurement with height." },
  { title: "Waist-to-Hip Ratio", slug: "waist-to-hip", category: "BODY HEALTH", icon: "📐" as const, description: "Understand the relationship between waist and hip." },
  { title: "Heart Rate Calculator", slug: "heart-rate-calculator", category: "FITNESS", icon: "❤️" as const, description: "Explore estimated exercise heart-rate zones." },
];
function ProductArt({ product }: { product: Product }) {
  return (
    <div aria-label={`Illustrated sample packaging for ${product.name}`} className={`product-visual product-visual--${product.art}`} role="img">
      <div className={`product-pack product-pack--${product.pack}`}>
        <span className="pack-wordmark">MINTAI</span><span className="pack-rule" />
        <span className="pack-label">{product.name.split(" ").slice(0, 2).join(" ")}</span>
        <span className="pack-detail">Concept</span>
      </div>
    </div>
  );
}

function ProductCard({ product, onDetails }: {
  product: Product;
  onDetails: (product: Product) => void;
}) {
  const price = product.price
    ? Number(String(product.price).replace(/[^\d.]/g, ""))
    : null;

  const originalPrice = product.originalprice
    ? Number(String(product.originalprice).replace(/[^\d.]/g, ""))
    : null;

  return (
    <article className="product-card">
      <div className="product-visual">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        ) : (
          <div>No product image available</div>
        )}
      </div>

      <div className="product-info">
        <span className="product-kind">
          {product.category || "Health & Beauty"}
        </span>

        <h3 className="product-name">{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-meta">
          {price !== null && Number.isFinite(price) && (
            <strong className="product-price">
              ₹{price.toLocaleString("en-IN")}
            </strong>
          )}

          {originalPrice !== null &&
            Number.isFinite(originalPrice) &&
            originalPrice > (price ?? 0) && (
              <del>₹{originalPrice.toLocaleString("en-IN")}</del>
            )}

          {product.discount && (
            <span className="product-discount">
              {product.discount}
            </span>
          )}
        </div>

        <div className="product-actions">
          <button
            className="product-button"
            type="button"
            onClick={() => onDetails(product)}
          >
            View Details
          </button>

          {product.link ? (
            <a
              className="product-button"
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Buy Now →
            </a>
          ) : (
            <span>Link unavailable</span>
          )}
        </div>
      </div>
    </article>
  );
}
type HeroSlide = {
  id?: number;
  title: string;
  highlight: string;
  description: string;
  tag: string;
  button_text: string;
  href: string;
  icon: string;
  offer: string;
  image_url?: string | null;
  sort_order?: number;
};
const defaultHeroSlides: HeroSlide[] = [
  {
    title: "Understand Your Health Reports",
    highlight: "with MintAI",
    description: "Upload a health report and explore its important values in simple language.",
    tag: "HEALTH REPORT SCANNER",
    button_text: "Explore Scanner",
    href: "#report-scanner",
    icon: "📄",
    offer: "Smart Report Insights",
  },
  {
    title: "Find the Right Doctor",
    highlight: "for Your Needs",
    description: "Explore doctor profiles and discover medical specialists.",
    tag: "FIND A DOCTOR",
    button_text: "Find a Doctor",
    href: "#doctors",
    icon: "👨‍⚕️",
    offer: "Doctor Discovery",
  },
  {
    title: "Book Your Lab Tests",
    highlight: "with Ease",
    description: "Explore diagnostic tests and laboratory services.",
    tag: "BOOK LAB TESTS",
    button_text: "Explore Lab Tests",
    href: "#lab-tests",
    icon: "🧪",
    offer: "Lab Test Discovery",
  },
  {
    title: "Discover Hospitals",
    highlight: "and Clinics",
    description: "Explore healthcare facilities and hospital services.",
    tag: "HOSPITALS & CLINICS",
    button_text: "Explore Hospitals",
    href: "#hospitals",
    icon: "🏥",
    offer: "Healthcare Network",
  },
  {
    title: "Emergency Ambulance",
    highlight: "Service Discovery",
    description: "Explore ambulance options and patient transport services.",
    tag: "AMBULANCE BOOKING",
    button_text: "Explore Ambulance",
    href: "#ambulance",
    icon: "🚑",
    offer: "Emergency Services",
  },
  {
    title: "Find a Blood Bank",
    highlight: "Save Lives",
    description: "Locate nearby blood banks and check blood availability.",
    tag: "EMERGENCY BLOOD SERVICES",
    button_text: "Find Blood Bank",
    href: "#blood-bank",
    icon: "🩸",
    offer: "Blood Availability",
  },
  {
    title: "Health & Beauty Store",
    highlight: "Explore Essentials",
    description: "Discover health, wellness and beauty products.",
    tag: "MINTAI STORE",
    button_text: "Visit Store",
    href: "#store",
    icon: "🛍️",
    offer: "Product Discovery",
  },
  {
    title: "Explore Smart Health",
    highlight: "Calculators & Tools",
    description: "Discover useful tools for health, fitness and nutrition.",
    tag: "AI HEALTH TOOLS",
    button_text: "Explore Tools",
    href: "#tools",
    icon: "🧮",
    offer: "Free Health Tools",
  },
  {
    title: "Learn About Health",
    highlight: "and Beauty",
    description: "Explore articles, wellness tips and health information.",
    tag: "HEALTH & BEAUTY BLOGS",
    button_text: "Read Blogs",
    href: "#blog",
    icon: "📚",
    offer: "Knowledge & Insights",
  },
];

export default function MintAIHome() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(defaultHeroSlides);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeCollection, setActiveCollection] = useState("All samples");
  const [productSearch, setProductSearch] = useState("");
  const [assistantPrompt, setAssistantPrompt] = useState("");
  const [assistantFeedback, setAssistantFeedback] = useState("");
  const [assistantMessages, setAssistantMessages] = useState<AssistantMessage[]>([]);
  const [assistantBusy, setAssistantBusy] = useState(false);
  const [assistantStatus, setAssistantStatus] = useState("Checking setup");
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [newsletterFeedback, setNewsletterFeedback] = useState("");
  const assistantInputRef = useRef<HTMLInputElement>(null);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [blogsLoading, setBlogsLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [visibleBlogs, setVisibleBlogs] = useState(4);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [homeDoctors, setHomeDoctors] = useState<any[]>([]);
  const [labs, setLabs] = useState<any[]>([]);
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [ambulances, setAmbulances] = useState<any[]>([]);
  const [bloodBanks, setBloodBanks] = useState<any[]>([]);
  const [productCount, setProductCount] = useState(0);
  useEffect(() => {
    const fetchProductCount = async () => {
      const { count, error } = await getSupabase ()
        .from("products")
        .select("*", { count: "exact", head: true });

      if (!error && count !== null) {
        setProductCount(count);
      }
    };
    fetchProductCount();
  }, []);
  useEffect(() => {
    const fetchBloodBanks = async () => {
      const { data } = await getSupabase ()
        .from("blood_banks")
        .select("*")
        .eq("is_active", true)
        .limit(4);
      if (data) setBloodBanks(data);
    };
    fetchBloodBanks();
  }, []);

  useEffect(() => {
    const fetchAmbulances = async () => {
      const { data } = await getSupabase ()
        .from("ambulances")
        .select("*")
        .eq("is_active", true)
        .limit(4);
      if (data) setAmbulances(data);
    };
    fetchAmbulances();
  }, []);
  useEffect(() => {
    const fetchHospitals = async () => {
      const { data, error } = await getSupabase ()
        .from("hospitals")
        .select("*")
        .eq("is_active", true)
        .limit(4);

      if (!error && data) {
        setHospitals(data);
      }
    };
    fetchHospitals();
  }, []);

  useEffect(() => {
    async function fetchLabs() {
      const { data, error } = await getSupabase ()
        .from("labs")
        .select("*")
        .eq("is_active", true)
        .order("id", { ascending: true })
        .limit(4);

      if (!error && data) {
        setLabs(data);
      }
    }

    fetchLabs();
  }, []);

  useEffect(() => {
    async function fetchHomeDoctors() {
      const { data, error } = await getSupabase ()
        .from("doctors")
        .select("id, name, specialty, experience, location, consultation_fee, rating")
        .eq("is_active", true)
        .order("id")
        .limit(4);

      if (error) {
        console.error("Home doctors error:", error);
        return;
      }

      setHomeDoctors(data || []);
    }

    fetchHomeDoctors();
  }, []);

  useEffect(() => {
    let active = true;

    fetch("/api/hero-slides")
      .then((res) => {
        if (!res.ok) throw new Error("Hero slides fetch failed");
        return res.json();
      })
      .then((data) => {
        if (active && data.success && Array.isArray(data.slides) && data.slides.length > 0) {
          setHeroSlides(data.slides);
          setActiveHeroSlide(0);
        }
      })
      .catch((error) => {
        console.error("Hero slides loading error:", error);
      });

    return () => {
      active = false;
    };
  }, []);


  useEffect(() => {
    if (heroSlides.length <= 1) return;

    const sliderTimer = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 4500);

    return () => window.clearInterval(sliderTimer);
  }, [heroSlides.length]);

  useEffect(() => {
    let active = true;
    fetch("/api/assistant")
      .then((response) => response.json() as Promise<{ configured?: boolean }>)
      .then(({ configured }) => {
        if (active) setAssistantStatus(configured ? "Provider configured · untested" : "Setup required");
      })
      .catch(() => {
        if (active) setAssistantStatus("Status unavailable");
      });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    let active = true;

    fetch("/api/blogs")
      .then((res) => {
        if (!res.ok) throw new Error("Blogs fetch failed");
        return res.json();
      })
      .then((data) => {
        if (active) {
          setBlogs(data.blogs || []);
          setBlogsLoading(false);
        }
      })
      .catch((error) => {
        console.error("Blog loading error:", error);
        if (active) setBlogsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    let active = true;

    fetch("/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Products fetch failed");
        return res.json();
      })
      .then((data) => {
        if (active) {
          setProducts(data.products ?? []);
        }
      })
      .catch((error) => {
        console.error("Products loading error:", error);
      });

    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    // 1. Check initial session
    const checkUser = async () => {
      const { data: { session } } = await getSupabase().auth.getSession();
      setUser(session?.user || null);
    };
    checkUser();

    // 2. Listen for auth changes
    const { data: authListener } = getSupabase().auth.onAuthStateChange((_event:any, session:any) => {
      setUser(session?.user || null);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const getDisplayCategory = (product: Product): string => {
    const category = (product.category ?? "").trim().toLowerCase();

    const details = [
      product.name ?? "",
      product.description ?? "",
      ...(product.keywords ?? []),
    ]
      .join(" ")
      .toLowerCase();

    // Category already saved in Supabase
    if (["skin care", "skincare"].includes(category)) {
      return "Skincare";
    }

    if (["hair care", "haircare"].includes(category)) {
      return "Haircare";
    }

    if (category === "personal care") {
      return "Personal Care";
    }

    if (
      ["health", "ayurvedic", "wellness", "weight loss"].includes(category)
    ) {
      return "Health & Wellness";
    }

    // Automatically classify products saved as Trending
    if (category === "trending" || category === "") {
      if (
        /shampoo|hair oil|hair serum|conditioner|hair growth|hair care/.test(details)
      ) {
        return "Haircare";
      }

      if (
        /face wash|face serum|retinol|moisturizer|sunscreen|skin care|skincare|collagen mask|dark spot|vitamin c serum/.test(details)
      ) {
        return "Skincare";
      }

      if (
        /soap|toothpaste|deodorant|body wash|personal hygiene/.test(details)
      ) {
        return "Personal Care";
      }

      return "Health & Wellness";
    }

    // Keep any other existing category visible under All
    return product.category?.trim() || "Other";
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" ||
      getDisplayCategory(product) === activeCategory;

    const query = productSearch.trim().toLowerCase();

    const searchableText = [
      product.name ?? "",
      product.category ?? "",
      product.description ?? "",
      ...(product.keywords ?? []),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      !query || searchableText.includes(query);

    return matchesCategory && matchesSearch;
  });


  function selectQuickPrompt(prompt: string) {
    setAssistantPrompt(prompt);
    setAssistantFeedback("");
    document.getElementById("assistant")?.scrollIntoView({ behavior: "smooth" });
    assistantInputRef.current?.focus();
  }

  async function submitAssistant(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const question = assistantPrompt.trim();
  if (!question || assistantBusy) {
    if (!question) setAssistantFeedback("Enter a question before sending.");
    return;
  }

  setAssistantBusy(true);
  setAssistantStatus("Request in progress");
  setAssistantFeedback("");

  // 👇 Dummy reply jab tak API key nahi aati
  setTimeout(() => {
    setAssistantMessages((prev) => [
      ...prev,
      { role: "user", content: question },
      { 
        role: "assistant", 
        content: "I am currently in learning mode! 🤖 My advanced AI features are coming very soon. Stay tuned!" 
      },
    ]);
    setAssistantPrompt("");
    setAssistantBusy(false);
    setAssistantStatus("Setup required");
  }, 1500);
}

  function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      setAttachedFile(null);
      setAssistantFeedback("Choose a JPG, PNG, WebP image, or PDF document.");
      event.currentTarget.value = "";
      return;
    }
    if (file.size === 0 || file.size > 8 * 1024 * 1024) {
      setAttachedFile(null);
      setAssistantFeedback("Choose a non-empty file smaller than 8 MB.");
      event.currentTarget.value = "";
      return;
    }
    setAttachedFile(file);
    setAssistantFeedback("");
  }

  function chooseCategory(category: string) {
    setActiveCategory(category);
    setActiveCollection("All samples");
    document.getElementById("store")?.scrollIntoView({ behavior: "smooth" });
  }

  function submitNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNewsletterFeedback("Newsletter signup is not connected. Your email was not sent or stored.");
  }

  const navLinks = [
    ["Home", "#home"],
    ["Doctors", "/doctors"],
    ["Lab Tests", "/lab-tests"],
    ["Hospitals", "/hospitals"],
    ["Ambulance", "/ambulance"],
    ["Blood Bank", "/blood-bank"],
    ["Blogs", "#blog"]
  ];

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="nav-inner">
          <a aria-label="MintAI home, powered by AI" className="brand" href="#home"><MintAILogo priority /></a>
          <nav aria-label="Main navigation" className="desktop-nav">{navLinks.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</nav>
          <div className="nav-actions">
            <button aria-expanded={searchOpen} aria-label={searchOpen ? "Close search" : "Open product search"} className="icon-button" onClick={() => setSearchOpen((open) => !open)} type="button"><Icon name={searchOpen ? "close" : "search"} /></button>
            {user ? (
              <div className="flex items-center gap-2 ml-2">

                {/* Profile Image with Fallback */}
                <div
                  onClick={() => router.push("/profile")}
                  className="relative w-8 h-8 rounded-full border border-emerald-200 cursor-pointer shadow-sm bg-[#087f70] flex items-center justify-center overflow-hidden"
                >
                  {/* Fallback Initial */}
                  <span className="text-white text-xs font-bold absolute">
                    {user.email ? user.email.charAt(0).toUpperCase() : "U"}
                  </span>

                  {/* Actual Image */}
                  <img
                    src={user.user_metadata?.avatar_url || user.user_metadata?.picture || `https://ui-avatars.com/api/?name=${user.email}&background=087f70&color=fff`}
                    alt="Profile"
                    className="w-full h-full object-cover relative z-10"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>

                {/* Logout Button */}
                <button
                  onClick={async () => {
                    await getSupabase().auth.signOut();
                    window.location.reload();
                  }}
                  className="text-sm font-bold text-red-500 hover:text-red-700 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => router.push("/login")}
                className="flex items-center gap-1.5 text-sm font-bold text-[#087f70] hover:text-[#065f53] transition px-2"
              >
                Login
              </button>
            )}

            {/* Cart Icon (Jo aapke paas pehle se tha) */}
            <button aria-expanded={mobileMenuOpen} aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"} className="icon-button mobile-menu-button" onClick={() => setMobileMenuOpen((open) => !open)} type="button"><Icon name={mobileMenuOpen ? "close" : "menu"} /></button>
          </div>
        </div>
        {searchOpen && (
          <div className="relative w-full max-w-md mx-auto z-50">
            {/* Search Input Form */}
            <form
              className="nav-search !relative !top-0 !right-0 !w-full !shadow-md border border-gray-200 bg-white"
              onSubmit={(event) => {
                event.preventDefault();
                setSearchOpen(false);
                setShowSuggestions(false);
                if (productSearch.trim()) {
                  router.push(`/search?q=${encodeURIComponent(productSearch.trim())}`);
                }
              }}
            >
              <Icon name="search" className="text-[#087f70]" />
              <input
                aria-label="Search products, labs, doctors..."
                onChange={(event) => setProductSearch(event.target.value)}
                placeholder="Search health, beauty, doctors..."
                value={productSearch}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="text-gray-900"
              />
            </form>

            {/* Quick Search Suggestions Dropdown */}
            {showSuggestions && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden text-left">
                <div className="p-3 bg-gray-50 border-b border-gray-100">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Quick Links</p>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {/* Aapke discoveryCards ka use karke dropdown */}
                  {discoveryCards.map((card: any) => (
                    <a
                      key={card.title}
                      href={card.href}
                      onClick={() => { setSearchOpen(false); setShowSuggestions(false); }}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-emerald-50 border-b border-gray-50 last:border-0 transition"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-[#087f70]">
                        <Icon name={card.icon} className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{card.title}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        {mobileMenuOpen && <nav aria-label="Mobile navigation" className="mobile-nav">{navLinks.map(([label, href]) => <a href={href} key={label} onClick={() => setMobileMenuOpen(false)}>{label}</a>)}</nav>}
      </header>

      <main id="home">
        <section aria-labelledby="hero-title" className="hero page-width">
          <div className="hero-top hero-carousel">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="eyebrow-mark">
                  <Icon name="spark" />
                </span>
                {heroSlides[activeHeroSlide].tag}
              </div>

              <h1 id="hero-title">
                {heroSlides[activeHeroSlide].title}{" "}
                <span>{heroSlides[activeHeroSlide].highlight}</span>
              </h1>

              <p className="hero-description">
                {heroSlides[activeHeroSlide].description}
              </p>

              <a
                className="mintai-hero-cta"
                href={heroSlides[activeHeroSlide].href}
              >
                <span>{heroSlides[activeHeroSlide].button_text}</span>
                <span className="mintai-hero-cta-icon">
                  <Icon name="arrow" />
                </span>
              </a>

              <div className="hero-slider-controls">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() =>
                    setActiveHeroSlide(
                      (current) => (current - 1 + heroSlides.length) % heroSlides.length
                    )
                  }
                >
                  ←
                </button>

                <span>
                  {activeHeroSlide + 1} / {heroSlides.length}
                </span>

                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() =>
                    setActiveHeroSlide(
                      (current) => (current + 1) % heroSlides.length
                    )
                  }
                >
                  →
                </button>
              </div>

              <div className="hero-slider-dots">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.tag}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={activeHeroSlide === index ? "true" : undefined}
                    className={activeHeroSlide === index ? "active" : ""}
                    onClick={() => setActiveHeroSlide(index)}
                  />
                ))}
              </div>
            </div>

            <div aria-hidden="true" className="hero-art">
              {heroSlides[activeHeroSlide].image_url ? (
                <img
                  className="hero-background-image"
                  src={heroSlides[activeHeroSlide].image_url}
                  alt=""
                />
              ) : null}

            </div>
          </div>
          </section> 
          <section aria-label="MintAI assistant" className="relative mt-12 overflow-hidden bg-white border border-gray-100 rounded-[32px] p-6 md:p-8 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]" id="assistant">
  
  {/* Header */}
  <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 border-b border-gray-100 pb-6">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-2xl bg-[#087f70] flex items-center justify-center text-white shadow-lg shadow-emerald-200">
        <Icon name="spark" className="w-6 h-6" />
      </div>
      <div>
        <h2 className="text-2xl font-black text-[#17382f] tracking-tight">Ask MintAI</h2>
        <p className="text-sm text-gray-500 font-medium mt-1">The World's First AI for Health & Beauty Services.</p>
      </div>
    </div>
    
    <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-200 self-start md:self-auto">
      <span className={`w-2 h-2 rounded-full ${assistantBusy ? "bg-amber-400 animate-pulse" : "bg-emerald-500"}`}></span>
      <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">
        {assistantBusy ? "Thinking..." : "Online"}
      </span>
    </div>
  </div>

  {/* Chat Messages Area (Only shows if there are messages) */}
  {assistantMessages.length > 0 && (
    <div className="mb-6 space-y-6 max-h-[400px] overflow-y-auto pr-2" role="log" aria-live="polite">
      {assistantMessages.map((message, index) => (
        <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
          <div className={`max-w-[85%] rounded-3xl px-5 py-3.5 text-[15px] leading-relaxed shadow-sm ${
            message.role === "user" 
              ? "bg-[#087f70] text-white rounded-br-sm" 
              : "bg-gray-50 border border-gray-100 text-gray-800 rounded-bl-sm"
          }`}>
            {message.content}
          </div>
        </div>
      ))}
    </div>
  )}

  {/* Input Area */}
              {/* Input Area */}
            <form onSubmit={submitAssistant} className="relative z-10 w-full mt-auto">
              <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full p-2 transition-all duration-300 shadow-sm">
                
                {/* Upload Button (Left Side) */}
                <label htmlFor="assistant-upload" className="p-2.5 text-gray-900 hover:text-[#087f70] hover:bg-emerald-50 rounded-full cursor-pointer transition shrink-0" title="Attach file">
                  <Icon name="upload" className="w-5 h-5" />
                  <input accept="image/jpeg,image/png,image/webp,application/pdf" className="hidden" id="assistant-upload" onChange={handleUpload} type="file" />
                </label>

                {/* Text Input */}
                                {/* Text Input */}
                <input
                  ref={assistantInputRef}
                  aria-label="Ask MintAI"
                  onChange={(event) => setAssistantPrompt(event.target.value)}
                  placeholder="Ask anything about health,beauty..."
                  value={assistantPrompt}
                  className="flex-1 bg-transparent border-none outline-none focus:outline-none focus:ring-0 focus:border-none !outline-none !ring-0 text-[15px] text-gray-800 placeholder:text-gray-400 py-2 px-1"
                />

                {/* Send Button (Right Side) */}
                <button
  type="submit"
  disabled={assistantBusy}
  className="text-[#087f70] hover:text-[#066b5e] p-2 rounded-full hover:bg-emerald-50 transition disabled:opacity-50 disabled:cursor-not-allowed shrink-0 mb-0.5"
>
  <Icon name="send" className="w-6 h-6" />
</button>
              </div>
            </form>
  {/* Attached File Note */}
  {attachedFile && (
    <p className="relative z-10 text-xs text-emerald-600 font-bold mt-3 ml-4 flex items-center gap-2">
      <Icon name="check" className="w-4 h-4" /> {attachedFile.name}
    </p>
  )}

  {/* Disclaimer */}
  <p className="relative z-10 mt-4 text-[11px] text-gray-400 text-center font-medium">
    MintAI provides educational information only. Consult a doctor for medical emergencies.
  </p>
  
  {assistantFeedback && (
    <p className="relative z-10 mt-3 text-xs text-red-500 font-bold bg-red-50 p-3 rounded-xl border border-red-100 text-center">
      {assistantFeedback}
    </p>
  )}
</section>

          <section aria-labelledby="discovery-title" className="section discovery-section">
            <div className="page-width">
              <div className="section-heading"><div className="section-heading-copy"><div className="section-kicker">A little more clarity</div><h2 className="section-title" id="discovery-title">Explore the MintAI Assistant</h2><p className="section-subtitle">When a provider is configured, ask about health and beauty information or sample product concepts.</p></div><a className="text-link" href="#assistant">Explore the assistant <Icon name="arrow" /></a></div>
              <div className="discovery-grid">
                {discoveryCards.map((card) => {
                  const sectionIds: Record<string, string> = {
                    "Health Report Scanner": "report-scanner",
                    "Find a Doctor": "doctors",
                    "Book Lab Tests": "lab-tests",
                    "Hospitals & Clinics": "hospitals",
                    "Ambulance Booking": "ambulance",
                    "Health & Beauty Store": "store",
                    "AI Health Tools": "tools",
                    "Health & Beauty Blogs": "blog",
                  };

                  const sectionId = sectionIds[card.title];

                  return (
                    <button
                      className="discovery-card"
                      key={card.title}
                      type="button"
                      onClick={() => {
                        if (sectionId) {
                          document.getElementById(sectionId)?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }
                      }}
                    >
                      <span className="feature-icon">
                        <Icon name={card.icon} />
                      </span>
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                      <Icon className="card-arrow" name="arrow" />
                    </button>
                  );
                })}
              </div>
            </div>
          </section>


          {/* HEALTH REPORT SCANNER SECTION */}
          <section className="section calculator-section" id="report-scanner">
            <div className="page-width">
              <div className="section-heading">
                <div className="section-heading-copy">
                  <div className="section-kicker">SMART HEALTH ANALYSIS</div>
                  <h2 className="section-title">Health Report Scanner</h2>
                  <p className="section-subtitle">
                    Upload your health reports and understand important health values in simple language.
                  </p>
                </div>
                <a className="text-link" href="/report-scanner">
                  Explore Scanner <Icon name="arrow" />
                </a>
              </div>
              <div className="tools-grid">
                <a className="tool-card calculator-card" href="/report-scanner">
                  <span className="feature-icon">📄</span>
                  <span className="calculator-category">AI HEALTH ANALYSIS</span>
                  <strong>AI Health Report Scanner</strong>
                  <span>Understand blood reports, CBC, sugar and other health parameters.</span>
                  <span className="calculator-link">Scan Your Report <Icon name="arrow" /></span>
                </a>
              </div>
            </div>
          </section>

          {/* FIND A DOCTOR SECTION */}
          <section className="section calculator-section" id="doctors">
            <div className="page-width">
              <div className="section-heading">
                <div className="section-heading-copy">
                  <div className="section-kicker">EXPERT MEDICAL CARE</div>
                  <h2 className="section-title">Find a Doctor</h2>
                  <p className="section-subtitle">
                    Discover doctors and find the right medical care for your needs.
                  </p>
                </div>

                <a className="text-link" href="/doctors">
                  Explore All Doctors <Icon name="arrow" />
                </a>
              </div>

              <div className="tools-grid">
                {homeDoctors.map((doctor) => (
                  <a
                    className="tool-card calculator-card"
                    href="/doctors"
                    key={doctor.id}
                  >
                    <span className="feature-icon">👨‍⚕️</span>

                    <span className="calculator-category">
                      {doctor.specialty}
                    </span>

                    <strong>{doctor.name}</strong>

                    <span>{doctor.experience} years experience</span>

                    <span>{doctor.location}</span>

                    <span>Consultation Fee: ₹{doctor.consultation_fee}</span>

                    <span>★ {doctor.rating} Rating</span>

                    <span className="calculator-link">
                      View Doctor <Icon name="arrow" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* LABS SECTION */}
          {/* LABS SECTION */}
          <section className="section calculator-section" id="lab-tests">
            <div className="page-width">
              <div className="section-heading">
                <div className="section-heading-copy">
                  <div className="section-kicker">DIAGNOSTIC SERVICES</div>
                  <h2 className="section-title">Diagnostic Labs Near You</h2>
                  <p className="section-subtitle">
                    Find trusted diagnostic labs in Vapi and Valsad.
                  </p>
                </div>
                <a className="text-link" href="/lab-tests">
                  Explore All Labs <Icon name="arrow" />
                </a>
              </div>

              {/* Grid changed to Tailwind for premium look */}
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                {/* Added .slice(0, 4) to show only 4 labs */}
                {labs.slice(0, 4).map((lab) => (
                  <a
                    href="/lab-tests"
                    key={lab.id}
                    className="group flex flex-col overflow-hidden rounded-[24px] border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* Image Section with Fallback */}
                    <div className="relative h-40 w-full overflow-hidden bg-emerald-50 flex items-center justify-center">
                      {(lab.image_url || lab.image) ? (
                        <img
                          src={lab.image_url || lab.image}
                          alt={lab.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      ) : (
                        <span className="text-5xl opacity-40">🏥</span>
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold text-emerald-800 shadow">
                        MintAI Lab
                      </span>
                    </div>

                    {/* Content Section */}
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        {lab.city || "Vapi"}, {lab.state || "Gujarat"}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-[#17382f] line-clamp-1">
                        {lab.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-gray-500 line-clamp-2">
                        {lab.address || "Address to be confirmed"}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-gray-600 line-clamp-1">
                        {lab.services || "Blood Tests, Health Checkup"}
                      </p>

                      <div className="mt-auto pt-4 flex items-center justify-between text-sm font-bold text-emerald-700">
                        <span>View Lab Details</span>
                        <Icon name="arrow" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>

            </div>
          </section>
          {/* HOSPITALS SECTION */}
          <section className="section calculator-section" id="hospitals">
            <div className="page-width">
              <div className="section-heading">
                <div className="section-heading-copy">
                  <div className="section-kicker">HOSPITAL & CLINIC SERVICES</div>
                  <h2 className="section-title">Hospitals & Clinics Near You</h2>
                  <p className="section-subtitle">
                    Explore hospitals and clinics near you.
                  </p>
                </div>
                <a className="text-link" href="/hospitals">
                  Explore All Hospitals <Icon name="arrow" />
                </a>
              </div>

              {/* Grid bilkul Labs jaisa */}
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                {hospitals.slice(0, 4).map((hospital) => (
                  <a
                    href="/hospitals"
                    key={hospital.id}
                    className="group flex flex-col overflow-hidden rounded-[24px] border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* Image Section */}
                    <div className="relative h-40 w-full overflow-hidden bg-emerald-50 flex items-center justify-center">
                      {hospital.image_url ? (
                        <img
                          src={hospital.image_url}
                          alt={hospital.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      ) : (
                        <span className="text-5xl opacity-40">🏥</span>
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold text-emerald-800 shadow">
                        MintAI {hospital.type || "Hospital"}
                      </span>
                    </div>

                    {/* Content Section */}
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        {hospital.city || "Vapi"}, {hospital.state || "Gujarat"}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-[#17382f] line-clamp-1">
                        {hospital.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-gray-500 line-clamp-2">
                        {hospital.address || "Address to be confirmed"}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-gray-600 line-clamp-1">
                        {hospital.services || "General Medicine"}
                      </p>

                      <div className="mt-auto pt-4 flex items-center justify-between text-sm font-bold text-emerald-700">
                        <span>View Hospital Details</span>
                        <Icon name="arrow" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>

            </div>
          </section>

          {/* AMBULANCE BOOKING SECTION */}



          {/* AMBULANCE SECTION */}
          <section className="section calculator-section" id="ambulance">
            <div className="page-width">
              <div className="section-heading">
                <div className="section-heading-copy">
                  <div className="section-kicker">EMERGENCY SERVICES</div>
                  <h2 className="section-title">Ambulance Booking</h2>
                  <p className="section-subtitle">
                    Explore ambulance options for patient transportation.
                  </p>
                </div>
                <a className="text-link" href="/ambulance">
                  Explore All Ambulance <Icon name="arrow" />
                </a>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {ambulances.map((amb: any) => (
                  <a
                    href="/ambulance"
                    key={amb.id}
                    className="group flex flex-col overflow-hidden rounded-[24px] border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative h-40 w-full overflow-hidden bg-emerald-50 flex items-center justify-center">
                      {amb.image_url ? (
                        <img
                          src={amb.image_url}
                          alt={amb.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                        />
                      ) : (
                        <span className="text-5xl opacity-40">🚑</span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        {amb.type || "Ambulance"}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-[#17382f] line-clamp-1">
                        {amb.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-gray-500 line-clamp-2">
                        {amb.description || "Ambulance service"}
                      </p>

                      <div className="mt-auto pt-4 flex items-center justify-between text-sm font-bold text-emerald-700">
                        <span>Explore Ambulance</span>
                        <Icon name="arrow" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
          {/* BLOOD BANK SECTION */}
          <section className="section calculator-section" id="blood-bank">
            <div className="page-width">
              <div className="section-heading">
                <div className="section-heading-copy">
                  <div className="section-kicker">EMERGENCY BLOOD SERVICES</div>
                  <h2 className="section-title">Nearby Blood Banks</h2>
                  <p className="section-subtitle">
                    Find nearby blood banks and check blood availability.
                  </p>
                </div>
                <a className="text-link" href="/blood-bank">
                  Explore All Blood Banks <Icon name="arrow" />
                </a>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {bloodBanks.slice(0, 4).map((bank: any) => (
                  <a
                    href="/blood-bank"
                    key={bank.id}
                    className="group flex flex-col overflow-hidden rounded-[24px] border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative h-40 w-full overflow-hidden bg-red-50 flex items-center justify-center">
                      {bank.image_url ? (
                        <img
                          src={bank.image_url}
                          alt={bank.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                        />
                      ) : (
                        <span className="text-5xl opacity-40">🩸</span>
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold text-red-600 shadow">
                        Blood Bank
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#087f70]">
                        {bank.city || "Vapi"}, {bank.state || "Gujarat"}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-[#17382f] line-clamp-1">
                        {bank.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-gray-500 line-clamp-2">
                        {bank.address || "Address to be confirmed"}
                      </p>

                      {/* Blood Groups Badges (Chote size me) */}
                      <div className="mt-3 flex flex-wrap gap-1">
                        {(bank.blood_groups || "A+, B+").split(",").slice(0, 3).map((group: string, i: number) => (
                          <span key={i} className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-red-600">
                            {group.trim()}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto pt-4 flex items-center justify-between text-sm font-bold text-[#087f70]">
                        <span>Inquire Now</span>
                        <Icon name="arrow" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>

            </div>
          </section>


          {/* TWO PREMIUM CARDS SECTION (MintAI Store & Near Medical Store) */}
          <section aria-labelledby="store-title" className="section store-section" id="store">
            <div className="page-width">
              <div className="section-heading mb-8">
                <div className="section-heading-copy">
                  <div className="section-kicker">THE MINTAI EDIT</div>
                  <h2 className="section-title" id="store-title">Discover Your Everyday Essentials</h2>
                  <p className="section-subtitle">
                    Explore health, beauty and wellness product concepts selected to show how MintAI could help you discover.
                  </p>
                </div>
              </div>

              {/* 2 Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Card 1: MintAI Store */}
                <a href="/store" className="group relative overflow-hidden rounded-[32px] bg-[#f4f9f4] border border-emerald-100 flex flex-col p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-100 text-3xl mb-6">
                      🛍️
                    </div>
                    <h3 className="text-3xl font-black text-[#17382f] mb-3">MintAI Store</h3>
                    <p className="text-gray-600 mb-8 max-w-sm">
                      Explore {productCount > 0 ? `${productCount}+` : "our"} affiliate health, wellness, and beauty products from top brands.
                    </p>
                    <span className="inline-flex items-center justify-center rounded-xl bg-[#087f70] px-6 py-3 text-sm font-bold text-white group-hover:bg-[#066b5e] transition">
                      Visit Store →
                    </span>
                  </div>
                </a>

                {/* Card 2: Near Medical Store */}
                <a href="/medical-store" className="group relative overflow-hidden rounded-[32px] bg-[#eef7fa] border border-blue-100 flex flex-col p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-100 text-3xl mb-6">
                      🏥
                    </div>
                    <h3 className="text-3xl font-black text-[#17382f] mb-3">Near Medical Store</h3>
                    <p className="text-gray-600 mb-8 max-w-sm">
                      Find local pharmacies and medical stores near your location for instant delivery.
                    </p>
                    <span className="inline-flex items-center justify-center rounded-xl bg-[#0e7490] px-6 py-3 text-sm font-bold text-white group-hover:bg-[#155e75] transition">
                      Find Stores →
                    </span>
                  </div>

                </a>

              </div>
            </div>
          </section>



          <section aria-labelledby="tools-title" className="section calculator-section" id="tools">
            <div className="page-width">
              <div className="section-heading">
                <div className="section-heading-copy">
                  <div className="section-kicker">MINTAI HEALTH TOOLS</div>
                  <h2 className="section-title" id="tools-title">
                    Popular Health Calculators
                  </h2>
                  <p className="section-subtitle">
                    Explore our most popular free tools for health, fitness and nutrition.
                  </p>
                </div>
                <a className="text-link" href="/tools">
                  View All 11 Calculators <Icon name="arrow" />
                </a>
              </div>

              <div className="tools-grid">
                {calculatorCards.slice(0, 4).map((tool, index) => (
                  <a
                    className="tool-card calculator-card"
                    href={`/tools/${tool.slug}`}
                    key={tool.slug}
                  >
                    <span className="feature-icon">
                      {tool.icon}
                    </span>
                    <span className="calculator-category">{tool.category}</span>
                    <strong>{tool.title}</strong>
                    <span>{tool.description}</span>
                    <span className="calculator-link">
                      Open Calculator <Icon name="arrow" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>


          <section aria-labelledby="learn-title" className="section learn-section" id="blog">
            <div className="page-width">
              <div className="section-heading">
                <div className="section-heading-copy">
                  <div className="section-kicker">EXPLORE • LEARN • GROW</div>

                  <h2 className="section-title" id="learn-title">
                    Health &amp; Beauty Insights
                  </h2>

                  <p className="section-subtitle">
                    Expert-backed articles, practical wellness tips and trusted
                    insights to help you make smarter health and beauty decisions.
                  </p>
                </div>

                <a className="text-link" href="/blog">
                  Explore All Articles <Icon name="arrow" />
                </a>
              </div>

              <div className="article-grid">
                {blogsLoading ? (
                  <p>Loading latest articles...</p>
                ) : blogs.length === 0 ? (
                  <p>No articles available right now.</p>
                ) : (
                  blogs.slice(0, visibleBlogs).map((article, index) => {
                    const artStyles = ["ingredients", "skin", "wellness"];
                    const icons = ["flask", "drop", "book"] as const;

                    const tag = Array.isArray(article.tags)
                      ? article.tags[0]
                      : "Health & Beauty";

                    return (
                      <article className="article-card" key={article.id}>
                        <div
                          aria-hidden="true"
                          className={`article-art article-art--${artStyles[index % 3]}`}
                        >
                          {article.featured_image || article.image ? (
                            <img
                              src={article.featured_image || article.image}
                              alt={article.title}
                              loading="lazy"
                              style={{
                                position: "absolute",
                                inset: 0,
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                objectPosition: "center",
                                display: "block",
                                zIndex: 2,
                              }}
                            />
                          ) : (
                            <span className="article-art-icon">
                              <Icon name={icons[index % 3]} />
                            </span>
                          )}
                        </div>

                        <div className="article-info">
                          <span className="article-tag">
                            {tag || "Health & Beauty"}
                          </span>

                          <h3>{article.title}</h3>

                          <p>
                            {article.excerpt || "Explore this health and beauty article."}
                          </p>

                          <a className="article-link" href={`/blog/${article.slug}`}>
                            Explore article <Icon name="arrow" />
                          </a>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
              {blogs.length > visibleBlogs && (
                <div style={{ textAlign: "center", margin: "32px 0" }}>
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleBlogs((current) =>
                        Math.min(current + 4, blogs.length)
                      )
                    }
                    style={{
                      padding: "14px 32px",
                      borderRadius: "30px",
                      background: "#176b45",
                      color: "#ffffff",
                      border: "none",
                      cursor: "pointer",
                      fontWeight: 600,
                      fontSize: "15px"
                    }}
                  >
                    Load More Articles
                  </button>
                </div>
              )}
            </div>
          </section>

          <section
            aria-labelledby="steps-title"
            className="section steps-section"
            id="how"
          >
            <div className="page-width">
              <div className="section-heading">
                <div className="section-heading-copy">
                  <div className="section-kicker">YOUR HEALTH, YOUR WAY</div>

                  <h2 className="section-title" id="steps-title">
                    How MintAI Works
                  </h2>

                  <p className="section-subtitle">
                    Discover healthcare services, compare your options and take
                    your next step with confidence.
                  </p>
                </div>
              </div>

              <div className="steps-grid">
                {[
                  {
                    number: "01",
                    title: "Discover",
                    copy: "Explore doctors, hospitals, lab tests, ambulance services and wellness products."
                  },
                  {
                    number: "02",
                    title: "Compare",
                    copy: "Review available services, provider details, prices and offers."
                  },
                  {
                    number: "03",
                    title: "Book",
                    copy: "Choose a doctor, lab test or healthcare service and submit your booking request."
                  },
                  {
                    number: "04",
                    title: "Get Care",
                    copy: "Receive booking updates and connect with the selected healthcare provider."
                  },
                ].map((step) => (
                  <div className="step-card" key={step.number}>
                    <span className="step-number">{step.number}</span>
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section aria-label="Trust and newsletter" className="trust-newsletter" id="trust">
            <div className="page-width trust-newsletter-grid">

              <section aria-labelledby="trust-title" className="trust-panel">
                <div className="section-kicker">TRUST, TRANSPARENCY & CARE</div>

                <h2 className="panel-title" id="trust-title">
                  Your health deserves clear information.
                </h2>

                <p className="panel-copy">
                  MintAI helps you explore healthcare and wellness options with
                  transparent information, clear details and thoughtful guidance.
                </p>

                <ul className="trust-list">
                  <li>
                    <Icon name="check" />
                    Compare available doctors, hospitals and lab services before making a choice.
                  </li>
                  <li>
                    <Icon name="check" />
                    Provider details, prices and offers are subject to confirmation.
                  </li>
                  <li>
                    <Icon name="check" />
                    Health information is educational and does not replace professional medical advice.
                  </li>
                </ul>
              </section>

              <section aria-labelledby="newsletter-title" className="newsletter-panel">
                <span className="newsletter-mark">
                  <Icon name="mail" />
                </span>

                <div className="section-kicker">STAY CONNECTED WITH MINTAI</div>

                <h2 className="panel-title" id="newsletter-title">
                  Get health updates in your inbox.
                </h2>

                <p className="panel-copy">
                  Be the first to hear about healthcare services, lab test offers,
                  doctor availability and wellness updates.
                </p>

                <form className="newsletter-form" onSubmit={submitNewsletter}>
                  <input
                    aria-label="Email address for MintAI updates"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    required
                    type="email"
                  />

                  <button className="primary-button" type="submit">
                    Subscribe Now <Icon name="arrow" />
                  </button>
                </form>

                {newsletterFeedback && (
                  <p aria-live="polite" className="newsletter-status" role="status">
                    {newsletterFeedback}
                  </p>
                )}

                <p className="newsletter-fineprint">
                  Newsletter signup is currently in demo mode. Email addresses are not stored.
                </p>
              </section>

            </div>
          </section>
      </main>

      <footer className="site-footer">
        <div className="page-width">
          <div className="footer-main">
            <div className="footer-brand-column"><a aria-label="MintAI home, powered by AI" className="brand" href="#home"><MintAILogo /></a><p className="footer-brand-copy">A more considered way to explore health, beauty, and the products that fit your everyday.</p></div>
            <div className="footer-column"><h3>Explore</h3><nav aria-label="Footer explore links" className="footer-links"><a href="/about">About MintAI</a><a href="#assistant">AI Assistant</a><a href="#store">Product Store</a><a href="#tools">Health Tools</a></nav></div>
            <div className="footer-column">
              <h3>Help &amp; information</h3>
              <nav aria-label="Footer information links" className="footer-links">
                <a href="mailto:support@mintai.in">Contact Support</a>
                <a href="/privacy-policy">Privacy Policy</a>
                <a href="/terms">Terms &amp; Conditions</a>
                <a href="/affiliate-disclosure">
                  Affiliate Disclosure
                </a>
              </nav>
            </div>
          </div>
          <div className="footer-bottom"><span>© 2026 MintAI · AI Health & Beauty Platform</span><span className="footer-bottom-note"><Icon name="shield" /> Not medical advice · No live products or services are connected</span></div>
        </div>
      </footer>

      {selectedProduct && <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}><section aria-labelledby="product-modal-title" aria-modal="true" className="product-modal" onClick={(event) => event.stopPropagation()} role="dialog"><button aria-label="Close product details" className="icon-button modal-close" onClick={() => setSelectedProduct(null)} type="button"><Icon name="close" /></button><ProductArt product={selectedProduct} /><div className="modal-content"><span className="product-kind">{selectedProduct.type} · not for sale</span><h2 id="product-modal-title">{selectedProduct.name}</h2><p>{selectedProduct.detail}</p><div className="modal-meta">Category: {selectedProduct.category}<br />Price: unavailable<br />Availability: not for sale</div><button className="secondary-button" onClick={() => setSelectedProduct(null)} type="button">Close sample details <Icon name="close" /></button></div></section></div>}
    </div>
  );
}
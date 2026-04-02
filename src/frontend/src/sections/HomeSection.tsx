import { Flame, Sparkles, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useStats } from "../hooks/useQueries";

const TRENDING_FOODS = [
  {
    emoji: "🍜",
    name: "Spicy Ramen",
    rank: "#1",
    fact: "Ramen sales spike 40% during cold weather",
    likes: "24.3K",
    img: "/assets/generated/food-ramen.dim_300x300.png",
  },
  {
    emoji: "🧋",
    name: "Bubble Tea",
    rank: "#2",
    fact: "Tapioca pearls are made from cassava root 🤯",
    likes: "19.7K",
    img: "/assets/generated/food-bubbletea.dim_300x300.png",
  },
  {
    emoji: "🍕",
    name: "Cheesy Pizza",
    rank: "#3",
    fact: "Americans eat 3 billion pizzas per year!",
    likes: "31.2K",
    img: "/assets/generated/food-pizza.dim_300x300.png",
  },
  {
    emoji: "🌮",
    name: "Street Tacos",
    rank: "#4",
    fact: "Tacos predate the arrival of Europeans",
    likes: "15.1K",
    img: null,
  },
  {
    emoji: "🍡",
    name: "Mochi Ice Cream",
    rank: "#5",
    fact: "Mochi has been made in Japan for over 1,000 years",
    likes: "11.8K",
    img: "/assets/generated/food-mochi.dim_300x300.png",
  },
];

const TALE_TEASERS = [
  {
    emoji: "🧪",
    title: "Why Do We Crave Sugar?",
    excerpt:
      "The science behind your sweet tooth — it's not just vibes, it's biology!",
    color: "oklch(0.65 0.22 340)",
  },
  {
    emoji: "🌍",
    title: "Midnight Snacks Around the World",
    excerpt:
      "From Korean ramyeon to Mexican elote — what the world eats at 2AM",
    color: "oklch(0.82 0.16 88)",
  },
  {
    emoji: "👻",
    title: "The Weirdest Food Combos That Actually Slap",
    excerpt: "Pickle juice + watermelon? Sounds unhinged. Tastes incredible.",
    color: "oklch(0.55 0.2 290)",
  },
];

export function HomeSection() {
  const { data: stats } = useStats();

  return (
    <section id="home" className="pt-16">
      {/* Hero */}
      <div className="hero-gradient w-full py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-white/60 backdrop-blur-sm text-xs font-semibold uppercase tracking-wider text-foreground">
              <Flame
                className="w-3.5 h-3.5"
                style={{ color: "oklch(0.65 0.22 340)" }}
              />
              Trending Now ✨
            </div>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-foreground leading-tight uppercase">
              Got a Craving?{" "}
              <span style={{ color: "oklch(0.65 0.22 340)" }}>We Know</span> The
              Vibe! 🔥
            </h1>
            <p className="text-sm md:text-base text-foreground/70 max-w-md leading-relaxed">
              Dive deep into the world of food obsessions. From the science of
              cravings to the wildest food facts — Craving Fever is your
              ultimate food knowledge hub. 🍕🍜🧋
            </p>
            <p
              className="font-display text-lg md:text-xl"
              style={{ color: "oklch(0.55 0.2 290)" }}
            >
              #CRAVINGFEVER ✨
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                data-ocid="home.primary_button"
                onClick={() =>
                  document
                    .getElementById("tales")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="font-body text-sm font-bold uppercase tracking-wide px-8 py-3 rounded-pill text-white transition-all hover:scale-105 active:scale-95"
                style={{
                  background: "oklch(0.165 0.055 264.5)",
                  boxShadow:
                    "0 0 0 2px oklch(0.78 0.12 210), 0 0 20px oklch(0.78 0.12 210 / 0.3)",
                }}
              >
                Explore Craving Tales 📖
              </button>
              <button
                type="button"
                data-ocid="home.secondary_button"
                onClick={() =>
                  document
                    .getElementById("community")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="font-body text-sm font-bold uppercase tracking-wide px-8 py-3 rounded-pill transition-all hover:scale-105 active:scale-95"
                style={{
                  background: "oklch(0.165 0.055 264.5)",
                  boxShadow:
                    "0 0 0 2px oklch(0.78 0.12 210), 0 0 20px oklch(0.78 0.12 210 / 0.3)",
                  color: "white",
                }}
              >
                Join Community 👥
              </button>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-sm md:max-w-md">
              <div
                className="rounded-3xl overflow-hidden shadow-2xl animate-float"
                style={{
                  background: "oklch(1 0 0 / 0.5)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <img
                  src="/assets/generated/hero-food-mosaic.dim_600x500.png"
                  alt="Food mosaic"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badges */}
              <div
                className="absolute -top-4 -right-4 px-3 py-1.5 rounded-pill text-white text-xs font-bold font-display shadow-lg"
                style={{ background: "oklch(0.65 0.22 340)" }}
              >
                🔥 Trending
              </div>
              <div
                className="absolute -bottom-4 -left-4 px-3 py-1.5 rounded-pill text-white text-xs font-bold font-display shadow-lg"
                style={{ background: "oklch(0.55 0.2 290)" }}
              >
                ✨ 50K+ Cravings Shared
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-foreground text-background py-5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center gap-1">
            <span
              className="font-display text-3xl"
              style={{ color: "oklch(0.78 0.12 210)" }}
            >
              {stats ? Number(stats.totalPosts).toLocaleString() : "..."}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider opacity-70">
              Community Posts 🔥
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span
              className="font-display text-3xl"
              style={{ color: "oklch(0.65 0.22 340)" }}
            >
              {stats ? Number(stats.totalTales).toLocaleString() : "..."}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider opacity-70">
              Craving Tales 📖
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span
              className="font-display text-3xl"
              style={{ color: "oklch(0.82 0.16 88)" }}
            >
              {stats ? Number(stats.totalLogEntries).toLocaleString() : "..."}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider opacity-70">
              Feasts Logged 🗺️
            </span>
          </div>
        </div>
      </div>

      {/* Trending Cravings */}
      <div className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-8"
          >
            <TrendingUp
              className="w-7 h-7"
              style={{ color: "oklch(0.65 0.22 340)" }}
            />
            <h2 className="font-display text-3xl md:text-4xl text-foreground uppercase">
              Trending Cravings 🔥
            </h2>
          </motion.div>

          <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-4">
            {TRENDING_FOODS.map((food, i) => (
              <motion.div
                key={food.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex-none w-52 bg-card rounded-2xl overflow-hidden shadow-card card-hover border border-border"
              >
                {food.img ? (
                  <div className="h-36 overflow-hidden">
                    <img
                      src={food.img}
                      alt={food.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className="h-36 flex items-center justify-center text-6xl"
                    style={{ background: "oklch(0.945 0.02 264)" }}
                  >
                    {food.emoji}
                  </div>
                )}
                <div className="p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="text-xs font-bold uppercase tracking-wider rounded-pill px-2 py-0.5 text-white"
                      style={{ background: "oklch(0.65 0.22 340)" }}
                    >
                      {food.rank}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      ❤️ {food.likes}
                    </span>
                  </div>
                  <h3 className="font-display text-base text-foreground">
                    {food.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {food.fact}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Craving Tales Teasers */}
      <div className="py-8 px-4 pb-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-8"
          >
            <Sparkles
              className="w-7 h-7"
              style={{ color: "oklch(0.55 0.2 290)" }}
            />
            <h2 className="font-display text-3xl md:text-4xl text-foreground uppercase">
              Craving Tales 📖
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TALE_TEASERS.map((tale, i) => (
              <motion.div
                key={tale.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-3xl p-8 card-hover cursor-pointer"
                style={{ background: tale.color }}
                onClick={() =>
                  document
                    .getElementById("tales")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <div className="text-6xl mb-4">{tale.emoji}</div>
                <h3 className="font-display text-xl text-white mb-2">
                  {tale.title}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {tale.excerpt}
                </p>
                <div className="mt-4 text-white/60 text-xs font-semibold uppercase tracking-wider">
                  Read More →
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

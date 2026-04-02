import { Skeleton } from "@/components/ui/skeleton";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { CravingTale } from "../backend.d";
import { useAllTales } from "../hooks/useQueries";

const CATEGORIES = ["ALL", "SCIENCE", "CULTURE", "WEIRD", "HISTORY"];

const CARD_COLORS = [
  "oklch(0.65 0.22 340)",
  "oklch(0.82 0.16 88)",
  "oklch(0.55 0.2 290)",
  "oklch(0.72 0.14 180)",
];

const BADGE_COLORS: Record<string, string> = {
  SCIENCE: "oklch(0.78 0.12 210)",
  CULTURE: "oklch(0.55 0.2 290)",
  WEIRD: "oklch(0.65 0.22 340)",
  HISTORY: "oklch(0.72 0.14 180)",
};

const FALLBACK_TALES: CravingTale[] = [
  {
    title: "Why Your Brain Wants Sugar",
    content:
      "Sugar triggers dopamine release in the brain's reward system, creating a feedback loop similar to addictive substances. That's why one cookie is never enough! Your blood sugar spikes and drops, sending craving signals to your brain.",
    emoji: "🍬",
    category: "SCIENCE",
  },
  {
    title: "The Origin of Street Food",
    content:
      "Street food culture dates back to ancient Rome, where street vendors sold bread, wine, and cooked meats. Today, over 2.5 billion people eat street food daily — it's one of the world's most universal food experiences.",
    emoji: "🌮",
    category: "HISTORY",
  },
  {
    title: "Pickle Ice Cream is Real",
    content:
      "Pickle-flavored ice cream exists and has a devoted following! The combo of salty, tangy, and sweet activates multiple taste receptors simultaneously, creating a flavor sensation that's surprisingly addictive.",
    emoji: "🥒",
    category: "WEIRD",
  },
  {
    title: "K-Food's Global Takeover",
    content:
      "Korean food culture has exploded globally thanks to K-pop and K-dramas. Tteokbokki, Korean fried chicken, and corn cheese have gone viral worldwide. The Korean food market grew by 400% internationally in the last decade.",
    emoji: "🇰🇷",
    category: "CULTURE",
  },
  {
    title: "Spice and the Pain Response",
    content:
      "Capsaicin in chili peppers tricks your brain into thinking your mouth is on fire. The resulting endorphin rush is why spicy food is addictive — your body literally rewards you for eating something 'dangerous'.",
    emoji: "🌶️",
    category: "SCIENCE",
  },
  {
    title: "Ancient Rome's Fast Food",
    content:
      "Pompeii had over 150 thermopolia — the ancient equivalent of fast-food counters. They served warm food and wine to the urban poor who had no kitchens. The concept of takeout is literally millennia old!",
    emoji: "🏛️",
    category: "HISTORY",
  },
];

export function TalesSection() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const { data: tales, isLoading } = useAllTales(activeCategory);

  const displayTales = tales && tales.length > 0 ? tales : FALLBACK_TALES;
  const filteredTales =
    activeCategory === "ALL"
      ? displayTales
      : displayTales.filter((t) => t.category.toUpperCase() === activeCategory);

  return (
    <section
      id="tales"
      className="py-20 px-4"
      style={{ background: "oklch(0.97 0.006 264.5)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill text-xs font-semibold uppercase tracking-wider text-white mb-5"
            style={{ background: "oklch(0.55 0.2 290)" }}
          >
            Knowledge Drop 📚
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-foreground uppercase mb-3">
            Craving Tales 📖
          </h2>
          <p className="text-muted-foreground text-base max-w-lg mx-auto">
            Food facts you never knew you needed. Science, culture, and
            straight-up weirdness.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              data-ocid="tales.tab"
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 rounded-pill text-xs font-bold uppercase tracking-wide transition-all hover:scale-105 active:scale-95"
              style={
                activeCategory === cat
                  ? {
                      background: "oklch(0.165 0.055 264.5)",
                      color: "white",
                      boxShadow: "0 0 15px oklch(0.78 0.12 210 / 0.35)",
                    }
                  : {
                      background: "oklch(1 0 0)",
                      color: "oklch(0.165 0.055 264.5)",
                      border: "1.5px solid oklch(0.92 0.01 264.5)",
                    }
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        {isLoading ? (
          <div
            data-ocid="tales.loading_state"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
              <Skeleton key={i} className="h-60 rounded-3xl" />
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredTales.length === 0 ? (
                <div
                  data-ocid="tales.empty_state"
                  className="col-span-full text-center py-16"
                >
                  <div className="text-5xl mb-3">🔍</div>
                  <p className="font-display text-xl text-muted-foreground">
                    No tales in this category yet!
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Check back soon for more food knowledge drops 📖
                  </p>
                </div>
              ) : (
                filteredTales.map((tale, i) => (
                  <motion.div
                    key={tale.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    data-ocid={`tales.item.${i + 1}`}
                    className="rounded-3xl p-7 card-hover relative overflow-hidden"
                    style={{ background: CARD_COLORS[i % CARD_COLORS.length] }}
                  >
                    <div className="absolute top-4 right-4">
                      <span
                        className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-pill text-white"
                        style={{ background: "oklch(0 0 0 / 0.25)" }}
                      >
                        {BADGE_COLORS[tale.category.toUpperCase()]
                          ? tale.category.toUpperCase()
                          : "MISC"}
                      </span>
                    </div>
                    <div className="text-5xl mb-4">{tale.emoji || "🍽️"}</div>
                    <h3 className="font-display text-xl text-white mb-3">
                      {tale.title}
                    </h3>
                    <p className="text-sm text-white/80 leading-relaxed line-clamp-4">
                      {tale.content}
                    </p>
                  </motion.div>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}

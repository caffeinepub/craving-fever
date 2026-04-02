import { motion } from "motion/react";

const FOOD_FACTS = [
  {
    stat: "90%",
    label: "Cravings Under 10 Min",
    desc: "Most cravings last less than 10 minutes if you can distract yourself! 🕐",
    emoji: "⏱️",
    color: "oklch(0.65 0.22 340)",
  },
  {
    stat: "73%",
    label: "Late Night Snackers",
    desc: "73% of people admit to raiding the fridge after midnight. No judgment here. 🌙",
    emoji: "🌙",
    color: "oklch(0.55 0.2 290)",
  },
  {
    stat: "200+",
    label: "Flavors in Dark Chocolate",
    desc: "A single dark chocolate bar contains over 200 distinct flavor compounds. 🍫",
    emoji: "🍫",
    color: "oklch(0.72 0.14 180)",
  },
];

const TEAM_VALUES = [
  {
    emoji: "🧠",
    title: "Science-Backed",
    desc: "We dig into the actual research behind why you crave what you crave.",
  },
  {
    emoji: "🌍",
    title: "Globally Curious",
    desc: "Food culture from every corner of the world, no passport required.",
  },
  {
    emoji: "💬",
    title: "Community First",
    desc: "Your cravings, your stories, your community. We just build the vibes.",
  },
  {
    emoji: "🔥",
    title: "Always Trending",
    desc: "Real-time food culture, memes, and the latest obsessions.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill text-xs font-semibold uppercase tracking-wider text-white mb-5"
            style={{ background: "oklch(0.65 0.22 340)" }}
          >
            About Us 💫
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-foreground uppercase mb-6">
            We're All About{" "}
            <span style={{ color: "oklch(0.65 0.22 340)" }}>The Crave</span> 🍕
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Craving Fever is the Gen-Z destination for food knowledge, culture,
            and community. We believe every craving has a story — whether it's
            the science behind sugar addiction, the history of street food, or
            why you always want pizza at 2AM.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {FOOD_FACTS.map((fact, i) => (
            <motion.div
              key={fact.stat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-3xl p-8 border border-border shadow-card card-hover"
            >
              <div className="text-4xl mb-4">{fact.emoji}</div>
              <div
                className="font-display text-5xl mb-2"
                style={{ color: fact.color }}
              >
                {fact.stat}
              </div>
              <h3 className="font-display text-xl text-foreground mb-2">
                {fact.label}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {fact.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl p-10 mb-12"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.165 0.055 264.5) 0%, oklch(0.25 0.08 280) 100%)",
          }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-display text-3xl md:text-4xl text-white mb-4 uppercase">
              Our Mission 🚀
            </h3>
            <p className="text-white/80 text-base md:text-lg leading-relaxed">
              We're on a mission to make food knowledge accessible,
              entertaining, and genuinely interesting. No gatekeeping. No boring
              lectures. Just real facts, real culture, and real community. If
              you've ever wondered why certain foods are irresistible, where
              food traditions come from, or what the world's weirdest food
              combos are — you're in the right place. 🌟
            </p>
          </div>
        </motion.div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM_VALUES.map((val, i) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-card rounded-2xl p-6 border border-border shadow-card text-center card-hover"
            >
              <div className="text-4xl mb-3">{val.emoji}</div>
              <h4 className="font-display text-lg text-foreground mb-2">
                {val.title}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

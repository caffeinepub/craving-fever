import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { PlusCircle, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { FoodLogEntry } from "../backend.d";
import { useAddFoodLog, useMyLogs } from "../hooks/useQueries";

const FOOD_EMOJIS = [
  "🍕",
  "🍜",
  "🌮",
  "🍔",
  "🍣",
  "🍩",
  "🧋",
  "🌯",
  "🥗",
  "🍦",
  "🥞",
  "🍱",
];

function getFoodEmoji(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
  return FOOD_EMOJIS[hash % FOOD_EMOJIS.length];
}

function getMilestone(count: number): { emoji: string; text: string } | null {
  if (count >= 10) return { emoji: "🏆", text: "10 Feasts! Legend Status!" };
  if (count >= 5) return { emoji: "⭐", text: "5 Feasts! You're on Fire!" };
  if (count >= 1) return { emoji: "🎉", text: "First Feast Logged!" };
  return null;
}

const SAMPLE_LOGS: FoodLogEntry[] = [
  {
    id: 1n,
    foodName: "Miso Ramen",
    description: "Super cozy on a rainy day, hit all the right spots",
    date: "2026-03-28",
    timestamp: 1743400000000000000n,
  },
  {
    id: 2n,
    foodName: "Matcha Lava Cake",
    description: "Absolutely unhinged flavor combo, would 100% order again",
    date: "2026-03-25",
    timestamp: 1743200000000000000n,
  },
  {
    id: 3n,
    foodName: "Street Tacos",
    description: "Al pastor with pineapple is the peak human experience",
    date: "2026-03-20",
    timestamp: 1742800000000000000n,
  },
];

export function FeastSection() {
  const [foodName, setFoodName] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const { data: logs, isLoading } = useMyLogs();
  const addFoodLog = useAddFoodLog();

  const displayLogs =
    logs && logs.length > 0 ? [...logs].reverse() : SAMPLE_LOGS;
  const milestone = getMilestone(displayLogs.length);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!foodName.trim() || !description.trim() || !date) {
      toast.error("Fill in all fields to log your feast! 🍕");
      return;
    }
    try {
      await addFoodLog.mutateAsync({
        foodName: foodName.trim(),
        description: description.trim(),
        date,
      });
      setFoodName("");
      setDescription("");
      toast.success("Feast logged! Your culinary journey grows 🗺️");
    } catch {
      toast.error("Couldn't log feast right now. Try again!");
    }
  };

  return (
    <section
      id="feast"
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
          className="text-center mb-12"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill text-xs font-semibold uppercase tracking-wider text-white mb-5"
            style={{ background: "oklch(0.82 0.16 88)" }}
          >
            Your Food Journey 🗺️
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-foreground uppercase mb-3">
            Follow Your Feast 🗺️
          </h2>
          <p className="text-muted-foreground text-base max-w-lg mx-auto">
            Track every delicious moment. Build your personal craving history.
            Never forget a banger meal.
          </p>
        </motion.div>

        {/* Milestone Banner */}
        {milestone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 rounded-2xl p-5 flex items-center gap-4 justify-center text-white"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.65 0.22 340), oklch(0.55 0.2 290))",
            }}
          >
            <Trophy className="w-7 h-7" />
            <span className="font-display text-xl">
              {milestone.emoji} {milestone.text}
            </span>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Log Form Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-3xl p-8 border border-border shadow-card"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                style={{ background: "oklch(0.82 0.16 88)" }}
              >
                <PlusCircle className="w-5 h-5" />
              </div>
              <h3 className="font-display text-2xl text-foreground">
                Log a Feast
              </h3>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              data-ocid="feast.card"
            >
              <div>
                <label
                  htmlFor="feast-food-name"
                  className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5 block"
                >
                  Food Name 🍽️
                </label>
                <Input
                  id="feast-food-name"
                  data-ocid="feast.input"
                  placeholder="e.g. Truffle Mac & Cheese"
                  value={foodName}
                  onChange={(e) => setFoodName(e.target.value)}
                  className="rounded-xl"
                />
              </div>
              <div>
                <label
                  htmlFor="feast-description"
                  className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5 block"
                >
                  Your Craving Story 📝
                </label>
                <textarea
                  id="feast-description"
                  data-ocid="feast.textarea"
                  placeholder="How did it make you feel? What made it unforgettable?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm resize-none h-24 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                />
              </div>
              <div>
                <label
                  htmlFor="feast-date"
                  className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5 block"
                >
                  Date 📅
                </label>
                <Input
                  id="feast-date"
                  data-ocid="feast.input"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="rounded-xl"
                />
              </div>
              <button
                data-ocid="feast.submit_button"
                type="submit"
                disabled={addFoodLog.isPending}
                className="w-full font-body text-sm font-bold uppercase tracking-wide py-3 rounded-xl text-white transition-all hover:opacity-90 disabled:opacity-50"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.82 0.16 88), oklch(0.65 0.22 340))",
                }}
              >
                {addFoodLog.isPending ? "Logging..." : "LOG THIS FEAST 🔥"}
              </button>
            </form>
          </motion.div>

          {/* Recent Activity Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-card rounded-3xl p-8 border border-border shadow-card"
          >
            <h3 className="font-display text-2xl text-foreground mb-6">
              Your Feast History 📜
            </h3>

            {isLoading ? (
              <div data-ocid="feast.loading_state" className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
                  <Skeleton key={i} className="h-16 rounded-xl" />
                ))}
              </div>
            ) : displayLogs.length === 0 ? (
              <div data-ocid="feast.empty_state" className="text-center py-12">
                <div className="text-5xl mb-3">🍽️</div>
                <p className="font-display text-lg text-muted-foreground">
                  No feasts logged yet!
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Start your culinary journey today 🌟
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-hide">
                {displayLogs.map((log, i) => (
                  <motion.div
                    key={String(log.id)}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    data-ocid={`feast.item.${i + 1}`}
                    className="flex items-start gap-3 p-4 rounded-xl border border-border hover:border-craving-yellow transition-colors"
                    style={{ background: "oklch(0.97 0.006 264.5)" }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-none"
                      style={{ background: "oklch(0.82 0.16 88 / 0.2)" }}
                    >
                      {getFoodEmoji(log.foodName)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-foreground truncate">
                          {log.foodName}
                        </span>
                        <span className="text-xs text-muted-foreground flex-none ml-2">
                          {log.date}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                        {log.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

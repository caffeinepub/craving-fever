import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Heart, MessageCircle, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Post } from "../backend.d";
import { useAllPosts, useCreatePost, useLikePost } from "../hooks/useQueries";

const AVATAR_COLORS = [
  "oklch(0.65 0.22 340)",
  "oklch(0.55 0.2 290)",
  "oklch(0.72 0.14 180)",
  "oklch(0.78 0.12 210)",
  "oklch(0.82 0.16 88)",
];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "just now";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const SAMPLE_POSTS: Post[] = [
  {
    id: 1n,
    content:
      "Okay but why does ramen at 2AM hit SO different?? 🍜🔥 My brain is wired weird",
    author: "noodlegirl",
    likes: 42n,
    timestamp: 1743500000000000000n,
  },
  {
    id: 2n,
    content:
      "Just discovered that combining hot cheetos with cream cheese is absolutely unhinged but also the best decision of my life 🧀🌶️",
    author: "snack_lord99",
    likes: 87n,
    timestamp: 1743400000000000000n,
  },
  {
    id: 3n,
    content:
      "The fact that bubble tea exists is proof that we live in the best timeline 🧋✨ pls fight me on this",
    author: "boba_chronicles",
    likes: 134n,
    timestamp: 1743300000000000000n,
  },
  {
    id: 4n,
    content:
      "Made mochi for the first time and honestly I felt like a culinary genius. Also failed 3 times before getting it right 😭🍡",
    author: "kitchenexplorer",
    likes: 56n,
    timestamp: 1743200000000000000n,
  },
];

export function CommunitySection() {
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const { data: posts, isLoading } = useAllPosts();
  const createPost = useCreatePost();
  const likePost = useLikePost();

  const displayPosts =
    posts && posts.length > 0 ? [...posts].reverse() : SAMPLE_POSTS;

  const handleSubmit = async () => {
    if (!content.trim() || !author.trim()) {
      toast.error("Share your craving and your name! 🍕");
      return;
    }
    try {
      await createPost.mutateAsync({
        content: content.trim(),
        author: author.trim(),
      });
      setContent("");
      toast.success("Your craving is out there! 🔥");
    } catch {
      toast.error("Couldn't post right now. Try again!");
    }
  };

  const handleLike = (postId: bigint) => {
    likePost.mutate(postId);
  };

  return (
    <section id="community" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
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
            style={{ background: "oklch(0.72 0.14 180)" }}
          >
            Drop Your Take 💬
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-foreground uppercase mb-3">
            Craving Community 👥
          </h2>
          <p className="text-muted-foreground text-base">
            Share your food obsessions, hot takes, and late-night revelations.
          </p>
        </motion.div>

        {/* Composer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-2xl p-5 mb-8 border border-border shadow-card"
          data-ocid="community.card"
        >
          <div className="flex gap-3 items-center mb-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold font-display flex-none"
              style={{ background: "oklch(0.65 0.22 340)" }}
            >
              {author ? author[0].toUpperCase() : "?"}
            </div>
            <Input
              data-ocid="community.input"
              placeholder="Your name..."
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="rounded-pill text-sm flex-none w-36"
            />
          </div>
          <div className="flex gap-3">
            <Input
              data-ocid="community.input"
              placeholder="SHARE YOUR CRAVING... 🔥"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="rounded-pill text-sm flex-1"
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            <button
              type="button"
              data-ocid="community.submit_button"
              onClick={handleSubmit}
              disabled={createPost.isPending}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white flex-none transition-all hover:scale-110 active:scale-95 disabled:opacity-50"
              style={{
                background: "oklch(0.165 0.055 264.5)",
                boxShadow: "0 0 15px oklch(0.78 0.12 210 / 0.3)",
              }}
              aria-label="Post craving"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Posts Feed */}
        {isLoading ? (
          <div data-ocid="community.loading_state" className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
              <Skeleton key={i} className="h-24 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {displayPosts.length === 0 ? (
              <div
                data-ocid="community.empty_state"
                className="text-center py-16"
              >
                <div className="text-5xl mb-3">🌟</div>
                <p className="font-display text-xl text-muted-foreground">
                  Be the first to share your craving!
                </p>
              </div>
            ) : (
              displayPosts.map((post, i) => (
                <motion.div
                  key={String(post.id)}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  data-ocid={`community.item.${i + 1}`}
                  className="bg-card rounded-2xl p-5 border border-border shadow-card"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold font-display flex-none"
                      style={{ background: getAvatarColor(post.author) }}
                    >
                      {post.author[0]?.toUpperCase() ?? "?"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm text-foreground">
                          @{post.author}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatTimestamp(post.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">
                        {post.content}
                      </p>
                      <div className="flex items-center gap-4 mt-3">
                        <button
                          type="button"
                          data-ocid={`community.toggle.${i + 1}`}
                          onClick={() => handleLike(post.id)}
                          className="flex items-center gap-1.5 text-xs font-semibold transition-all hover:scale-110 active:scale-90"
                          style={{ color: "oklch(0.65 0.22 340)" }}
                          aria-label="Like post"
                        >
                          <Heart className="w-4 h-4" />
                          {Number(post.likes)}
                        </button>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <MessageCircle className="w-4 h-4" />
                          <span>Reply</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}

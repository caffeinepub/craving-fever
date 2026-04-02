import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CravingTale, FoodLogEntry, Post, Stats } from "../backend.d";
import { useActor } from "./useActor";

export function useStats() {
  const { actor, isFetching } = useActor();
  return useQuery<Stats>({
    queryKey: ["stats"],
    queryFn: async () => {
      if (!actor)
        return { totalPosts: 0n, totalLogEntries: 0n, totalTales: 0n };
      return actor.getStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllPosts() {
  const { actor, isFetching } = useActor();
  return useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllTales(category?: string) {
  const { actor, isFetching } = useActor();
  return useQuery<CravingTale[]>({
    queryKey: ["tales", category ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      if (category && category !== "ALL") {
        return actor.getTalesByCategory(category);
      }
      return actor.getAllTales();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyLogs() {
  const { actor, isFetching } = useActor();
  return useQuery<FoodLogEntry[]>({
    queryKey: ["my-logs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyLogs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreatePost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      content,
      author,
    }: { content: string; author: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createPost(content, author);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

export function useLikePost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (postId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.likePost(postId);
    },
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: ["posts"] });
      const previous = queryClient.getQueryData<Post[]>(["posts"]);
      queryClient.setQueryData<Post[]>(
        ["posts"],
        (old) =>
          old?.map((p) =>
            p.id === postId ? { ...p, likes: p.likes + 1n } : p,
          ) ?? [],
      );
      return { previous };
    },
    onError: (_err, _postId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["posts"], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

export function useAddFoodLog() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      foodName,
      description,
      date,
    }: {
      foodName: string;
      description: string;
      date: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addFoodLog(foodName, description, date);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-logs"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

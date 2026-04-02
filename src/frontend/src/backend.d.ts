import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Stats {
    totalTales: bigint;
    totalLogEntries: bigint;
    totalPosts: bigint;
}
export interface CravingTale {
    title: string;
    content: string;
    emoji: string;
    category: string;
}
export type Time = bigint;
export interface Post {
    id: bigint;
    content: string;
    author: string;
    likes: bigint;
    timestamp: Time;
}
export interface FoodLogEntry {
    id: bigint;
    date: string;
    description: string;
    timestamp: Time;
    foodName: string;
}
export interface backendInterface {
    addFoodLog(foodName: string, description: string, date: string): Promise<bigint>;
    createPost(content: string, author: string): Promise<bigint>;
    getAllLogs(): Promise<Array<FoodLogEntry>>;
    getAllPosts(): Promise<Array<Post>>;
    getAllTales(): Promise<Array<CravingTale>>;
    getMyLogs(): Promise<Array<FoodLogEntry>>;
    getStats(): Promise<Stats>;
    getTalesByCategory(category: string): Promise<Array<CravingTale>>;
    likePost(postId: bigint): Promise<bigint>;
}

declare const zipInput: HTMLInputElement | null;
declare const zipPattern: RegExp;
declare const aname = "Ada";
declare let labsCompleted: number;
declare let isEnrolled: boolean;
declare const goalsList: HTMLUListElement | null;
declare const goals: string[];
declare const likeBtn: HTMLButtonElement | null;
declare const likeCount: HTMLParagraphElement | null;
declare const likeMessage: HTMLElement;
declare const LikeCounter: {
    likes: number;
    increment(): void;
    render(): void;
};
declare function updateLikeDisplay(count: number): void;
declare function formatLikes(value: number | string): string;
declare function getGreetingAfterDelay(): Promise<string>;
declare function showGreeting(): Promise<void>;
declare const factBtn: HTMLButtonElement;
declare const factDisplay: HTMLElement;
declare function loadFact(): Promise<void>;
declare const themeBtn: HTMLButtonElement;
type Theme = "light" | "dark";
declare function getStoredTheme(): Theme;
declare const locationBtn: HTMLButtonElement;
declare const locationDisplay: HTMLElement;
interface UserLocation {
    latitude: number;
    longitude: number;
    accuracy?: number;
}
interface CatFact {
    fact: string;
    length: number;
}
declare function saveToStorage<T>(key: string, value: T): void;
declare function loadFromStorage<T>(key: string): T | null;
declare const savedLikes: number | null;
declare const someCatFact: CatFact;
declare const savedFact: CatFact | null;
//# sourceMappingURL=script.d.ts.map
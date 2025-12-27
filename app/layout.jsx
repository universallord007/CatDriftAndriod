// src/app/page.js
import GameLayout from "@/components/GameLayout";

export const metadata = {
  title: "CatDrift 3D",
  description: "Drive fast, don't make the cat sad.",
};

export default function Home() {
  return (
    /**
     * 1. 'fixed inset-0' locks the game to the screen edges (no scrolling).
     * 2. 'w-full h-full' ensures it fills the landscape view.
     * 3. 'touch-none' is CRITICAL: it prevents the phone from 
     * intercepting your game touches as "scroll" gestures.
     */
    <main className="fixed inset-0 w-full h-full bg-black overflow-hidden touch-none">
      <GameLayout />
    </main>
  );
}
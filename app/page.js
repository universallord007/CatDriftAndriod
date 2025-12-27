// src/app/page.js
import GameLayout from "@/components/GameLayout";

export const metadata = {
  title: "CatDrift 3D",
  description: "Drive fast, don't make the cat sad.",
};

export default function Home() {
  return (
    /* 1. Fixed position prevents the "bounce" effect when swiping on Android.
      2. w-screen and h-screen ensure it fills the landscape view completely.
      3. overflow-hidden is the final guard against accidental scrolling.
    */
    <main className="fixed inset-0 w-screen h-screen bg-black overflow-hidden">
      <GameLayout />
    </main>
  );
}
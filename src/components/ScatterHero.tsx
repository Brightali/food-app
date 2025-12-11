"use client";
import { useEffect, useState } from "react";

interface CardData {
  width: number;
  height: number;
  top: number;
  left: number;
}

export default function ScatterHero() {
  const [cardCount, setCardCount] = useState<number>(6);
  const [cards, setCards] = useState<CardData[]>([]);

  // Number of cards per screen size
  useEffect(() => {
    const updateCount = () => {
      const w = window.innerWidth;

      if (w >= 1440) setCardCount(6);
      else if (w >= 1024) setCardCount(5);
      else if (w >= 768) setCardCount(4);
      else if (w >= 480) setCardCount(3);
      else setCardCount(2);
    };

    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  // Generate horizontal-aligned cards with equal spacing
  useEffect(() => {
    const hero = document.getElementById("scatter-hero") as HTMLElement | null;
    if (!hero) return;

    const heroWidth = hero.offsetWidth;
    const heroHeight = hero.offsetHeight;

    const centerY = heroHeight / 2 - 100;

    const GAP = 24; // <<== constant horizontal gap
    let cursorX = GAP;

    const newCards: CardData[] = [];

    for (let i = 0; i < cardCount; i++) {
      const width = Math.floor(120 + Math.random() * 110); // 120–200px
      const height = Math.floor(160 + Math.random() * 150); // 160–260px

      // If row would overflow the hero width, stop placing more cards
      if (cursorX + width + GAP > heroWidth) break;

      newCards.push({
        width,
        height,
        top: centerY,
        left: cursorX,
      });

      cursorX += width + GAP; // move to next slot
    }

    setCards(newCards);
  }, [cardCount]);

  return (
    <div
      id="scatter-hero"
      className="relative w-full h-[500px] bg-gray-100 overflow-hidden"
    >
      {cards.map((card, index) => (
        <div
          key={index}
          className="absolute rounded-xl overflow-hidden bg-white"
          style={{
            top: card.top,
            left: card.left,
            width: card.width,
            height: card.height,
            transition: "0.35s ease",
          }}
        >
          <img
            src={`https://picsum.photos/${card.width}/${card.height}?random=${index}`}
            alt="placeholder"
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}

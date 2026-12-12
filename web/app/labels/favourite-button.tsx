"use client";

import { useState } from "react";

export default function FavouriteButton({ id }: { id: string }) {
  const [isFav, setIsFav] = useState(false);
  console.log(
    "Rendering FavouriteButton component with id:",
    id,
    "isFav:",
    isFav,
  );

  return (
    <button
      className={`rounded px-4 py-2 text-white ${isFav ? "bg-red-500 hover:bg-red-600" : "bg-gray-500 hover:bg-gray-600"}`}
      aria-label={isFav ? "Remove from favourites" : "Add to favourites"}
      aria-pressed={isFav}
      onClick={() => {
        setIsFav((f) => !f);
      }}
    >
      {isFav ? "★" : "☆"}
    </button>
  );
}

import React from "react";
import ToyCard from "./ToyCard";

export default function ToyContainer({ toys, onDelete, onLike }) {
  return (
    <div className="toy-container">
      {toys.map((toy) => (
        <ToyCard
          key={toy.id}
          toy={toy}
          onDelete={onDelete}
          onLike={onLike}
        />
      ))}
    </div>
  );
}
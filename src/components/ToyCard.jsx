import React from "react";

export default function ToyCard({ toy, onDelete, onLike }) {
  //                                ^^^^^^^^ must be destructured
  return (
    <div className="toy-card">
      <h3>{toy.name}</h3>
      <img src={toy.image} alt={toy.name} />
      <p>Likes: {toy.likes}</p>
      <button onClick={() => onLike(toy.id)}>Like</button>
      <button onClick={() => onDelete(toy.id)}>Donate</button>
    </div>
  );
}

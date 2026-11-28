import React from "react";

import { useState } from "react";

const API = "http://localhost:3001/toys";

export default function ToyForm({ onAddToy }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newToy = { name, image, likes: 0 }; // initial likes = 0

    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newToy),
    })
      .then((r) => r.json())
      .then((savedToy) => {
        onAddToy(savedToy);  // add to state in App
        setName("");
        setImage("");
      });
  };

  return (
    <form onSubmit={handleSubmit} className="toy-form">
      <input
        placeholder="Toy name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        required
      />
      <button type="submit">Add Toy</button>
    </form>
  );
}

import React, { useState } from "react";
import Header from "./components/Header";

import { useEffect } from "react";
import ToyContainer from "./components/ToyContainer";
import ToyForm from "./components/ToyForm";

const API = "http://localhost:3001/toys";

export default function App() {
  const [toys, setToys] = useState([]);

  useEffect(() => {
    fetch(API)
      .then((r) => r.json())
      .then(setToys);
  }, []);

  const handleAddToy = (toy) => setToys((prev) => [...prev, toy]);

  const handleDelete = (id) => {
    fetch(`${API}/${id}`, { method: "DELETE" }).then(() => {
      setToys((prev) => prev.filter((toy) => toy.id !== id));
    });
  };

  const handleLike = (id) => {
    const toy = toys.find((t) => t.id === id);
    fetch(`${API}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ likes: toy.likes + 1 }),
    })
      .then((r) => r.json())
      .then((updated) => {
        setToys((prev) =>
          prev.map((t) => (t.id === updated.id ? updated : t))
        );
      });
  };

  return (
    <div className="app">
      <h1>Toy Shop</h1>
      <ToyForm onAddToy={handleAddToy} />
      <ToyContainer toys={toys} onDelete={handleDelete} onLike={handleLike} />
    </div>
  );
}

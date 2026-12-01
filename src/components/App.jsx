import React, { useState, useEffect } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

const API_URL = "http://localhost:3001/toys";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [toys, setToys] = useState([]);

  // GET: load all toys on page load
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setToys(data))
      .catch((err) => console.error("Failed to fetch toys:", err));
  }, []);

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  // POST: add a new toy (likes start at 0)
  function handleAddToy(newToy) {
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newToy, likes: 0 }),
    })
      .then((res) => res.json())
      .then((createdToy) => setToys((toys) => [...toys, createdToy]))
      .catch((err) => console.error("Failed to add toy:", err));
  }

  // DELETE: donate a toy
  function handleDonateToy(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then((res) => {
        if (res.ok) {
          setToys((toys) => toys.filter((toy) => toy.id !== id));
        }
      })
      .catch((err) => console.error("Failed to delete toy:", err));
  }

  // PATCH: like a toy, keeping the original order
  function handleLikeToy(toy) {
    fetch(`${API_URL}/${toy.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ likes: toy.likes + 1 }),
    })
      .then((res) => res.json())
      .then((updatedToy) =>
        setToys((toys) =>
          toys.map((t) => (t.id === updatedToy.id ? updatedToy : t))
        )
      )
      .catch((err) => console.error("Failed to like toy:", err));
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm onAddToy={handleAddToy} /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      <ToyContainer
        toys={toys}
        onDonateToy={handleDonateToy}
        onLikeToy={handleLikeToy}
      />
    </>
  );
}

export default App;
import React, { useState } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

function App() {
  const [showForm, setShowForm] = useState(false);

  const handleDelete = (id) => {
  fetch(`${API}/${id}`, { method: "DELETE" }).then(() => {
    setToys((prev) => prev.filter((toy) => toy.id !== id));
  });
};

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
     <ToyContainer toys={toys} onDelete={handleDelete} onLike={handleLike} />
    </>
  );
}

export default App;

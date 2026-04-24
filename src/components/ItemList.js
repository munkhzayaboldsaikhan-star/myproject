import React, { useEffect, useState } from "react";

const API = "http://127.0.0.1:5000";

function ItemList() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");

  const fetchItems = async () => {
    const res = await fetch(API + "/items");

    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // ADD ITEM
  const addItem = async () => {
    await fetch(API + "/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: input })
    });

    setInput("");
    fetchItems();
  };

  return (
    <div>
      <div className="input-group mb-3">
        <input
          className="form-control"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter item"
        />
        <button className="btn btn-primary" onClick={addItem}>
          Add
        </button>
      </div>

      <ul className="list-group">
        {items.map((item) => (
          <li key={item.id} id={`item-${item.id}`} className="list-group-item">
            {item.name} --- {item.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ItemList;
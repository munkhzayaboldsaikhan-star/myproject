import React from "react";
import ItemList from "../components/ItemList";

function PageOne() {
  return (
    <div>
      <h1>My Items</h1>
      <p>Manage your item list with add and view features.</p>
      <ItemList />
    </div>
  );
}

export default PageOne;

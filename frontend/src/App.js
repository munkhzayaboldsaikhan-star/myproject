import React, { useState } from "react";
import './App.css';
import PageOne from "./pages/PageOne";
import PageTwo from "./pages/PageTwo";
import PageThree from "./pages/PageThree";
import PageFour from "./pages/PageFour";

const pages = [
  { key: "page-one", label: "Page One", component: <PageOne /> },
  { key: "page-two", label: "Page Two", component: <PageTwo /> },
  { key: "page-three", label: "Page Three", component: <PageThree /> },
  { key: "page-four", label: "Page Four", component: <PageFour /> },
];

function App() {
  const [page, setPage] = useState(pages[0].key);
  const selectedPage = pages.find((item) => item.key === page);

  return (
    <div className=" d-flex " style={{height:'100vh'}}>
      <div style={{ width:'30%'}}> <nav className="nav nav-pills mb-4 bg-primary p-4">
        <div className="nav flex-column nav-pills" id="v-pills-tab" role="tablist" aria-orientation="vertical">
        {pages.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`nav-link ${page === item.key ? "active" : ""}`}
            onClick={() => setPage(item.key)}
          >
            {item.label}
          </button>
        ))}
        </div>
      </nav></div>
      <div style={{backgroundColor:'blue', padding: '20px', width:'70%'}}>{selectedPage ? selectedPage.component : <div>Page not found.</div>} </div>
     

      
    </div>
  );
}

export default App;
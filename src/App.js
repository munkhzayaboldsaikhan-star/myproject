import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import MobileMenu from "./components/MobileMenu";
import "./App.css";
import PageOne from "./pages/PageOne";
import PageTwo from "./pages/PageTwo";
import PageThree from "./pages/PageThree";
import PageFour from "./pages/PageFour";
import PageFive from "./pages/PageFive";
import PageSix from "./pages/PageSix";
import PageSeven from "./pages/PageSeven";

const pages = [
  { key: "page-one", label: "Статистик хөтөлбөрийн тухай", component: <PageOne /> },
  { key: "page-two", label: "Статистикч мэргэжил нь", component: <PageTwo /> },
  { key: "page-three", label: "Статистикчийн ажлын байр", component: <PageThree /> },
  { key: "page-four", label: "Статистик, хэрэглээний математикийн тэнхим", component: <PageFour /> },
  { key: "page-five", label: "Статистик хөтөлбөрийн сургалтын төлөвлөгөө", component: <PageFive /> },
  { key: "page-six", label: "Тэтгэлэг", component: <PageSix /> },
  { key: "page-seven", label: "Боловсролын зээл", component: <PageSeven /> },
];

 function App() {
  const [page, setPage] = useState(pages[0].key);
  const selectedPage = pages.find((item) => item.key === page);

  return (
    <Container fluid style={{ padding: 0 }}>
      <Row className="g-0">
        {/* Компьютер дээрх хажуугийн цэс */}
        <Col lg={3} className="d-none d-lg-block bg-primary text-white" style={{ minHeight: '100vh' }}>
          <div className="p-3">
            <h4>МТЭС - МКУТ</h4>
            <hr />
            {pages.map((item) => (
              <div 
                key={item.key} 
                onClick={() => setPage(item.key)}  
                className={`p-2 menu-item ${page === item.key ? 'active' : ''}`}
              >
                {item.label}
              </div>
            ))}
          </div>
        </Col>

        {/* Үндсэн агуулга болон Утасны цэс */}
        <Col lg={9} xs={12} className="p-4">
          <div className="d-lg-none mb-3">
            <MobileMenu pages={pages} setPage={setPage} currentPage={page} />
          </div>
          {selectedPage ? selectedPage.component : <div>Хуудас олдсонгүй</div>}
        </Col>
      </Row>
    </Container>
  );
}

export default App;
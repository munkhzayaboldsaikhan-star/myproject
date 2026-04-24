import React, { useState } from "react";
import { Document, Page, pdfjs } from 'react-pdf';
import { Container, Button, Card } from 'react-bootstrap'; // Card энд заавал байна

import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function PageFive() {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  return (
    <Container className="p-4">
        <h6 className="text-secondary text-uppercase mb-2">Тодруулах асуулт 4</h6>

      <h2 className="fw-bold mb-4"> Статистик, хөтөлбөрийн сургалтын төлөвлөгөө </h2>

      <p style={{ fontSize: '18px', color: '#6c757d', marginBottom: '20px' }}>
            МТЭС-ийн хөтөлбөрүүд
          </p>
      <Card>
        <Card.Body className="d-flex flex-column align-items-center">
          <Document
            file="/stat_curriculum.pdf"
            onLoadSuccess={onDocumentLoadSuccess}
          >
            <Page pageNumber={pageNumber} width={600} />
          </Document>

          <div className="mt-3">
            <Button variant="outline-primary" disabled={pageNumber <= 1} onClick={() => setPageNumber(pageNumber - 1)}>
              Өмнөх
            </Button>
            <span className="mx-3">Хуудас {pageNumber} / {numPages}</span>
            <Button variant="outline-primary" disabled={pageNumber >= numPages} onClick={() => setPageNumber(pageNumber + 1)}>
              Дараах
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default PageFive; // Энэ мөр байгаа эсэхийг шалгаарай
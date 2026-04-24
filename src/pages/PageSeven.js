import React from "react";
import { Container, Card, Button } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

function PageOne() {
  return (
    <Container className="p-4">
      <h6 className="text-secondary text-uppercase mb-2">Тодруулах асуулт 7</h6>
      <h2 className="fw-bold mb-4">Боловсролын зээл</h2>
      
      <p style={{ fontSize: '18px', color: '#6c757d', marginBottom: '20px' }}>
        МТЭС-ийн хөтөлбөрүүд
      </p>

      {/* 1-р Карт: Эрэлттэй мэргэжил */}
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Эрэлттэй мэргэжлээр суралцдаг сурагчдад төлбөрийн тусламж</Card.Title>
          <Card.Text>
            Боловсролын зээлийн талаарх мэдээллийг доорх холбоосоор орж үзнэ үү.
          </Card.Text>
          <a href="https://elf.gov.mn/zems/" target="_blank" rel="noopener noreferrer">
            Боловсролын Зээлийн Сангийн вэбсайт руу орох
          </a>
        </Card.Body>
      </Card>

      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Багш, багш мэргэжлээр суралцагч,Баг ажилтны 1 хүүхдийн  тэтгэлэг</Card.Title>
          <Card.Text>
            Боловсролын зээлийн талаарх мэдээллийг доорх холбоосоор орж үзнэ үү.
          </Card.Text>
          <a href="https://elf.gov.mn/babbmst/" target="_blank" rel="noopener noreferrer">
            Боловсролын Зээлийн Сангийн вэбсайт руу орох
          </a>
        </Card.Body>
      </Card>

      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Монгол улсын засгийн газрын тэтгэлэг</Card.Title>
          <Card.Text>
            Боловсролын зээлийн талаарх мэдээллийг доорх холбоосоор орж үзнэ үү.
          </Card.Text>
          <a href="https://elf.gov.mn/muzgt/" target="_blank" rel="noopener noreferrer">
            Боловсролын Зээлийн Сангийн вэбсайт руу орох
          </a>
        </Card.Body>
      </Card>

       <Card className="mb-4">
        <Card.Body>
          <Card.Title>Засгийн газар хоорондын гэрээгэээр суралцагч</Card.Title>
          <Card.Text>
            Боловсролын зээлийн талаарх мэдээллийг доорх холбоосоор орж үзнэ үү.
          </Card.Text>
          <a href="https://elf.gov.mn/zghgs//" target="_blank" rel="noopener noreferrer">
            Боловсролын Зээлийн Сангийн вэбсайт руу орох
          </a>
        </Card.Body>
      </Card>

      {/* 2-р Карт: Буцалтгүй тусламж */}
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Буцалтгүй тусламжаар суралцдаг сурагчдад төлбөрийн тусламж</Card.Title>
          <Card.Text>
            Боловсролын зээлийн талаарх мэдээллийг доорх холбоосоор орж үзнэ үү.
          </Card.Text>
          <div className="mb-3">
            <a href="https://elf.gov.mn/bts/" target="_blank" rel="noopener noreferrer">
              Боловсролын Зээлийн Сангийн вэбсайт руу орох
            </a>
          </div>
          <Card.Title className="mt-4">Боловсролын Зээлийн Сан</Card.Title>
          <Card.Text>
            Тэтгэлэг болон зээлийн талаарх дэлгэрэнгүй мэдээллийг албан ёсны эх сурвалжаас авна уу.
          </Card.Text>
          <Button variant="primary" href="https://elf.gov.mn/bts/" target="_blank">
            ELF.gov.mn руу очих
          </Button>
        </Card.Body>
      </Card>
      
    </Container>
  );
}

export default PageOne;
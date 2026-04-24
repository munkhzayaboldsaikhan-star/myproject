import { Navbar, Offcanvas, Nav } from 'react-bootstrap';

function MobileMenu({ pages, setPage, currentPage }) {
  return (
    <Navbar expand="lg" className="bg-primary d-lg-none"> {/* d-lg-none: Зөвхөн утас дээр гарна */}
      <Navbar.Toggle aria-controls="offcanvasNavbar" />
      <Navbar.Offcanvas id="offcanvasNavbar" placement="start">
        <Offcanvas.Header closeButton><Offcanvas.Title>Цэс</Offcanvas.Title></Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            {pages.map((item) => (
              <Nav.Link key={item.key} onClick={() => setPage(item.key)} active={currentPage === item.key}>
                {item.label}
              </Nav.Link>
            ))}
          </Nav>
        </Offcanvas.Body>
      </Navbar.Offcanvas>
    </Navbar>
  );
}
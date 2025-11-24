import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar, Nav, Card, Row, Col, Button } from 'react-bootstrap';
import './App.css';

function App() {
  return (
    <div>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#">Mi Página</Navbar.Brand>
          <Nav className="ml-auto">
            <Nav.Link href="#inicio">Inicio</Nav.Link>
            <Nav.Link href="#servicios">Servicios</Nav.Link>
            <Nav.Link href="#contacto">Contacto</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <div className="text-center bg-primary text-white p-5">
        <h1>Bienvenido a Mi Página</h1>
        <p>Diseño moderno usando React y Bootstrap</p>
        <Button variant="light">Saber más</Button>
      </div>

      {/* Sección de Cards */}
      <Container className="my-5">
        <Row>
          <Col md={4}>
            <Card className="shadow-sm mb-4">
              <Card.Img variant="top" src="https://via.placeholder.com/300" />
              <Card.Body>
                <Card.Title>Card 1</Card.Title>
                <Card.Text>Descripción breve de este card.</Card.Text>
                <Button variant="primary">Ver más</Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow-sm mb-4">
              <Card.Img variant="top" src="https://via.placeholder.com/300" />
              <Card.Body>
                <Card.Title>Card 2</Card.Title>
                <Card.Text>Descripción breve de este card.</Card.Text>
                <Button variant="primary">Ver más</Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow-sm mb-4">
              <Card.Img variant="top" src="https://via.placeholder.com/300" />
              <Card.Body>
                <Card.Title>Card 3</Card.Title>
                <Card.Text>Descripción breve de este card.</Card.Text>
                <Button variant="primary">Ver más</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <div className="bg-dark text-white text-center p-3">
        © 2025 Mi Página - Todos los derechos reservados
      </div>
    </div>
  );
}

export default App;

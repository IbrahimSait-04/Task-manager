import { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import api from "../services/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "user" });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/auth/register", form);
      localStorage.setItem("token", data.token);
      window.location.href = "/task";
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1b1b1b, #232323, #111)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col md={4}>
            <Card
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.15)",
                backdropFilter: "blur(10px)",
                borderRadius: "15px",
                color: "white",
                boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
              }}
            >
              <Card.Body>
                <Card.Title
                  className="text-center mb-4"
                  style={{ fontWeight: "700", fontSize: "1.5rem" }}
                >
                  REGISTER
                </Card.Title>

                {error && <Alert variant="danger">{error}</Alert>}

                <Form onSubmit={submit}>
                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: "#bbb" }}>Name</Form.Label>
                    <Form.Control
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      style={{
                        background: "#2a2a2a",
                        color: "white",
                        border: "1px solid #444",
                      }}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: "#bbb" }}>Email</Form.Label>
                    <Form.Control
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                      style={{
                        background: "#2a2a2a",
                        color: "white",
                        border: "1px solid #444",
                      }}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: "#bbb" }}>Password</Form.Label>
                    <Form.Control
                      type="password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      required
                      style={{
                        background: "#2a2a2a",
                        color: "white",
                        border: "1px solid #444",
                      }}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label style={{ color: "#bbb" }}>Role</Form.Label>
                    <Form.Select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      style={{
                        background: "#2a2a2a",
                        color: "white",
                        border: "1px solid #444",
                      }}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </Form.Select>
                  </Form.Group>

                  <div className="d-grid">
                    <Button
                      type="submit"
                      style={{
                        background: "linear-gradient(90deg, #ff8c00, #ff5500)",
                        border: "none",
                        fontWeight: "600",
                        padding: "10px",
                        borderRadius: "8px",
                      }}
                    >
                      Create account
                    </Button>
                  </div>
                </Form>

                <div className="mt-3 text-center">
                  <a href="/login" style={{ color: "#ff7b25" }}>
                    Already have an account? Login
                  </a>
                </div>

              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Table,
  Alert,
  Badge,
  Card,
} from "react-bootstrap";
import api from "../services/api";
import AppNavbar from "../components/Navbar.jsx";

export default function Task() {
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Pending",
    due_date: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");

  const loadProfile = async () => {
    const { data } = await api.get("/auth/profile");
    setProfile(data);
  };

  const loadTasks = async () => {
    const { data } = await api.get("/tasks");
    setTasks(data);
  };

  useEffect(() => {
    loadProfile();
    loadTasks();
  }, []);

  const resetForm = () => {
    setForm({ title: "", description: "", status: "Pending", due_date: "" });
    setEditingId(null);
  };

  const save = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, form);
        setMsg("Task updated");
      } else {
        await api.post("/tasks", form);
        setMsg("Task created");
      }
      resetForm();
      loadTasks();
      setTimeout(() => setMsg(""), 1500);
    } catch (e) {
      alert(e.response?.data?.message || "Save failed");
    }
  };

  const editRow = (t) => {
    setEditingId(t._id);
    setForm({
      title: t.title || "",
      description: t.description || "",
      status: t.status || "Pending",
      due_date: t.due_date || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      setMsg("Task deleted");
      loadTasks();
      setTimeout(() => setMsg(""), 1500);
    } catch (e) {
      alert(e.response?.data?.message || "Delete failed");
    }
  };

  const renderStatusBadge = (status) => {
    const s = (status || "").toLowerCase();
    if (s === "completed")
      return <Badge bg="success">Completed</Badge>;
    if (s === "pending")
      return <Badge bg="warning" text="dark">Pending</Badge>;
    return <Badge bg="secondary">{status || "N/A"}</Badge>;
  };

  return (
    <>
      <AppNavbar profile={profile} />

      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #050816, #101726, #050816)",
          padding: "30px 0",
        }}
      >
        <Container>
          {msg && (
            <Alert
              variant="success"
              className="shadow-sm"
              style={{ maxWidth: "600px", margin: "0 auto 20px auto" }}
            >
              {msg}
            </Alert>
          )}

          {/* Header */}
          <Row className="mb-3">
            <Col className="text-center text-light">
              <h2 style={{ fontWeight: 600, letterSpacing: "0.04em" }}>
                Task Manager
              </h2>
              <p className="text-muted mb-0" style={{ fontSize: "0.9rem" }}>
                Create, update, and track your tasks in one place.
              </p>
            </Col>
          </Row>

          {/* Form Card */}
          <Row className="justify-content-center mb-4">
            <Col lg={10}>
              <Card
                className="mb-3"
                style={{
                  background: "rgba(15, 23, 42, 0.9)",
                  borderRadius: "16px",
                  border: "1px solid rgba(148, 163, 184, 0.4)",
                  color: "#e5e7eb",
                  boxShadow: "0 18px 45px rgba(0, 0, 0, 0.6)",
                }}
              >
                <Card.Body>
                  <Card.Title className="mb-3" style={{ fontWeight: 600 }}>
                    {editingId ? "Edit Task" : "Create Task"}
                  </Card.Title>

                  <Form onSubmit={save}>
                    <Row className="g-3">
                      <Col md={3}>
                        <Form.Group>
                          <Form.Label>Title</Form.Label>
                          <Form.Control
                            placeholder="Task title"
                            value={form.title}
                            onChange={(e) =>
                              setForm({ ...form, title: e.target.value })
                            }
                            required
                            style={{
                              backgroundColor: "#020617",
                              borderColor: "#334155",
                              color: "#e5e7eb",
                            }}
                          />
                        </Form.Group>
                      </Col>

                      <Col md={3}>
                        <Form.Group>
                          <Form.Label>Description</Form.Label>
                          <Form.Control
                            placeholder="Short description"
                            value={form.description}
                            onChange={(e) =>
                              setForm({ ...form, description: e.target.value })
                            }
                            required
                            style={{
                              backgroundColor: "#020617",
                              borderColor: "#334155",
                              color: "#e5e7eb",
                            }}
                          />
                        </Form.Group>
                      </Col>

                      <Col md={2}>
                        <Form.Group>
                          <Form.Label>Status</Form.Label>
                          <Form.Select
                            value={form.status}
                            onChange={(e) =>
                              setForm({ ...form, status: e.target.value })
                            }
                            style={{
                              backgroundColor: "#020617",
                              borderColor: "#334155",
                              color: "#e5e7eb",
                            }}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Completed">Completed</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>

                      <Col md={2}>
                        <Form.Group>
                          <Form.Label>Due Date</Form.Label>
                          <Form.Control
                            type="date"
                            value={form.due_date}
                            onChange={(e) =>
                              setForm({ ...form, due_date: e.target.value })
                            }
                            required
                            style={{
                              backgroundColor: "#020617",
                              borderColor: "#334155",
                              color: "#e5e7eb",
                            }}
                          />
                        </Form.Group>
                      </Col>

                      <Col
                        md={2}
                        className="d-flex align-items-end justify-content-start"
                      >
                        <div>
                          <Button
                            type="submit"
                            className="me-2"
                            style={{
                              background:
                                "linear-gradient(90deg, #f97316, #ea580c)",
                              border: "none",
                              fontWeight: 600,
                              paddingInline: "18px",
                            }}
                          >
                            {editingId ? "Update" : "Create"}
                          </Button>
                          {editingId && (
                            <Button
                              variant="outline-light"
                              onClick={resetForm}
                              style={{
                                borderColor: "#64748b",
                                color: "#cbd5f5",
                              }}
                            >
                              Cancel
                            </Button>
                          )}
                        </div>
                      </Col>
                    </Row>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Tasks Table Card */}
          <Row className="justify-content-center">
            <Col lg={10}>
              <Card
                style={{
                  background: "rgba(15, 23, 42, 0.95)",
                  borderRadius: "16px",
                  border: "1px solid rgba(148, 163, 184, 0.4)",
                  color: "#e5e7eb",
                  boxShadow: "0 18px 45px rgba(0, 0, 0, 0.6)",
                }}
              >
                <Card.Body>
                  <Card.Title className="mb-3" style={{ fontWeight: 600 }}>
                    Your Tasks
                  </Card.Title>

                  <div className="table-responsive">
                    <Table
                      hover
                      bordered
                      size="sm"
                      className="align-middle mb-0"
                      variant="dark"
                    >
                      <thead style={{ backgroundColor: "#020617" }}>
                        <tr>
                          <th>Title</th>
                          <th>Description</th>
                          <th>Status</th>
                          <th>Due Date</th>
                          <th style={{ width: 160 }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tasks.length === 0 ? (
                          <tr>
                            <td
                              colSpan="5"
                              className="text-center text-muted py-3"
                            >
                              No tasks yet. Create your first task above.
                            </td>
                          </tr>
                        ) : (
                          tasks.map((t) => (
                            <tr key={t._id}>
                              <td>{t.title}</td>
                              <td>
                                {t.description || (
                                  <span className="text-muted">—</span>
                                )}
                              </td>
                              <td>{renderStatusBadge(t.status)}</td>
                              <td>
                                {t.due_date || (
                                  <span className="text-muted">—</span>
                                )}
                              </td>
                              <td>
                                <div className="d-flex gap-2">
                                  <Button
                                    size="sm"
                                    variant="outline-info"
                                    onClick={() => editRow(t)}
                                  >
                                    Edit
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline-danger"
                                    onClick={() => remove(t._id)}
                                  >
                                    Delete
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </Table>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

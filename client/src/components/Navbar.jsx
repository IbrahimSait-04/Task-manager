import { Navbar, Container, Nav, Dropdown } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";

export default function AppNavbar({ profile }) {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <Navbar
      expand="lg"
      className="mb-4"
      style={{
        background: "rgba(15, 23, 42, 0.6)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
      }}
      variant="dark"
    >
      <Container>
        {/* Logo */}
        <Navbar.Brand href="/task" className="d-flex align-items-center gap-2">
          <img
            src="/logo.png"
            alt="Logo"
            height="45"
            style={{ borderRadius: "8px" }}
          />
          <span
            style={{
              fontWeight: "700",
              letterSpacing: "1px",
              background: "linear-gradient(90deg, #f97316, #fb923c)",
              WebkitBackgroundClip: "text",
              color: "transparent",
              fontSize: "1.1rem",
            }}
          >
            Personal Task Manager
          </span>
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>
          <Nav className="me-auto"></Nav>

          {/* Profile Dropdown */}
          {profile && (
            <Dropdown align="end">
              <Dropdown.Toggle
                variant="dark"
                className="d-flex align-items-center gap-2"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "#e5e7eb",
                  borderRadius: "10px",
                  paddingInline: "14px",
                }}
              >
                <FaUserCircle size={22} />
                <span className="fw-semibold">
                  {profile.name} ({profile.role})
                </span>
              </Dropdown.Toggle>

              <Dropdown.Menu
                style={{
                  background: "rgba(15, 23, 42, 0.95)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <Dropdown.Item
                  onClick={logout}
                  style={{ color: "#f87171", fontWeight: 500 }}
                >
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

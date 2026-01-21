import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col, Card, Button, Form, Spinner, Navbar, Nav } from "react-bootstrap";
import { FaRobot, FaPaperPlane, FaTrash, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const SERVER_URL = "http://192.168.29.24:8000"; // FastAPI

function ChatBot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "مرحباً! كيف يمكنني مساعدتك اليوم؟", timestamp: new Date() },
  ]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const navigate = useNavigate();

  // تمرير تلقائي لأسفل
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // إرسال السؤال إلى FastAPI
  const sendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() || loading) return;

    const userMessage = { sender: "user", text, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setText("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("question", userMessage.text);

      // زيادة مهلة Fetch لتجنب مشاكل الرد الطويل
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 ثانية

      const response = await fetch(`${SERVER_URL}/ask`, {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const data = await response.json();
      console.log("Response from server:", data); // للتأكد من الرد
      const botReply = data.answer || "⚠️ لم يصل رد من الخادم";
      setMessages((prev) => [...prev, { sender: "bot", text: botReply, timestamp: new Date() }]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "❌ خطأ في الاتصال بالخادم", timestamp: new Date() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
  };

  return (
    <div className="rtl-arabic arabic-text" style={{ minHeight: "100vh" }}>
      <Navbar className="navbar-custom" expand="lg" fixed="top">
        <Container>
          <Navbar.Brand className="navbar-brand-custom">
            <FaRobot className="me-2" />
            ChatBot
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Button
                variant="outline-light"
                size="sm"
                onClick={() => navigate("/profile")}
                className="me-2"
              >
                <FaArrowLeft className="me-2" />
                العودة للملف الشخصي
              </Button>
              <Button variant="outline-danger" size="sm" onClick={handleClearChat}>
                <FaTrash className="me-2" />
                مسح المحادثة
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="pt-5 mt-5">
        <Row className="justify-content-center">
          <Col lg={8} xl={6}>
            <Card
              className="glass-card shadow-lg border-0 mt-4"
              style={{ height: "calc(100vh - 150px)" }}
            >
              <Card.Header className="bg-transparent border-bottom border-secondary">
                <div className="d-flex align-items-center justify-content-between">
                  <h4 className="mb-0 text-light">
                    <FaRobot className="me-3 text-success" />
                    المساعد الذكي
                  </h4>
                  <div className="text-muted small">متصل</div>
                </div>
              </Card.Header>

              <Card.Body
                className="overflow-auto"
                style={{ maxHeight: "calc(100vh - 350px)", background: "rgba(255, 255, 255, 0.02)" }}
              >
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`d-flex mb-3 ${
                      message.sender === "user" ? "justify-content-end" : "justify-content-start"
                    }`}
                  >
                    <div
                      style={{
                        maxWidth: "75%",
                        padding: "10px 14px",
                        borderRadius: "15px",
                        backgroundColor: message.sender === "user" ? "#0d6efd" : "#e9ecef",
                        color: message.sender === "user" ? "#fff" : "#000",
                      }}
                    >
                      {message.text}
                    </div>
                  </div>
                ))}
                <div ref={bottomRef}></div>
                {loading && (
                  <div className="text-center mt-2">
                    <Spinner animation="border" size="sm" />
                  </div>
                )}
              </Card.Body>

              <Card.Footer>
                <Form onSubmit={sendMessage} className="d-flex gap-2">
                  <Form.Control
                    type="text"
                    placeholder="اكتب سؤالك هنا..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    disabled={loading}
                  />
                  <Button
                    type="submit"
                    className="btn-custom"
                    style={{
                      borderRadius: "50%",
                      width: "50px",
                      height: "50px",
                      padding: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    disabled={loading}
                  >
                    {loading ? <Spinner animation="border" size="sm" /> : <FaPaperPlane />}
                  </Button>
                </Form>
              </Card.Footer>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default ChatBot;

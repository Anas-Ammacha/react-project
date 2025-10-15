import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Navbar, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import arabicTranslations from '../translations/arabic';

const AddSession = () => {
  const navigate = useNavigate();
  const t = arabicTranslations;
  
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('success');
  
  const [sessionData, setSessionData] = useState({
    court: '',
    baseNumber: '',
    previousSession: '',
    client: '',
    opponent: '',
    postponementReason: '',
    nextSession: '',
    sessionTime: '',
    notes: ''
  });

  // Court options
  const courtOptions = [
    'المحكمة العامة بالرياض',
    'محكمة الأحوال الشخصية',
    'المحكمة التجارية',
    'المحكمة الجزائية',
    'المحكمة العمالية',
    'محكمة التنفيذ',
    'المحكمة الإدارية',
    'محكمة الاستئناف'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSessionData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const required = ['court', 'baseNumber', 'client', 'nextSession'];
    const missing = required.filter(field => !sessionData[field].trim());
    
    if (missing.length > 0) {
      setAlertMessage('يرجى ملء جميع الحقول المطلوبة');
      setAlertType('danger');
      setShowAlert(true);
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Generate session ID
      const sessionId = 'CS' + String(Date.now()).slice(-6);
      
      // Simulate saving session data
      const newSession = {
        ...sessionData,
        id: sessionId,
        dateAdded: new Date().toISOString()
      };

      // Show success message
      setAlertMessage(`تم إضافة الجلسة بنجاح برقم: ${sessionId}`);
      setAlertType('success');
      setShowAlert(true);

      // Reset form after 2 seconds and navigate back
      setTimeout(() => {
        navigate('/calendar');
      }, 2000);
    }
  };

  const handleCancel = () => {
    navigate('/calendar');
  };

  const resetForm = () => {
    setSessionData({
      court: '',
      baseNumber: '',
      previousSession: '',
      client: '',
      opponent: '',
      postponementReason: '',
      nextSession: '',
      sessionTime: '',
      notes: ''
    });
    setShowAlert(false);
  };

  return (
    <div className="rtl-arabic arabic-text">
      {/* Navigation Bar */}
      <Navbar className="navbar-custom" expand="lg" fixed="top">
        <Container>
          <Navbar.Brand className="navbar-brand-custom">
            <i className="fas fa-balance-scale me-2"></i>
            {t.appName}
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Button 
                variant="outline-light" 
                size="sm"
                onClick={handleCancel}
              >
                <i className="fas fa-arrow-left me-2"></i>
                العودة إلى التقويم
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="pt-5 mt-4 pb-5">
        <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="brand-title">
            <i className="fas fa-plus-circle me-3"></i>
            إضافة جلسة جديدة
          </h2>
          <p className="lead text-light opacity-75">
            إدخال معلومات الجلسة الجديدة
          </p>
        </div>

        {showAlert && (
          <Alert 
            variant={alertType} 
            className="mb-4" 
            data-aos="fade-in"
            dismissible 
            onClose={() => setShowAlert(false)}
          >
            <i className="fas fa-info-circle me-2"></i>
            {alertMessage}
          </Alert>
        )}

        <Card className="glass-card" data-aos="fade-up">
          <Card.Body className="p-4">
            <Form onSubmit={handleSubmit}>
              {/* Court Information Section */}
              <div className="mb-5">
                <h4 className="mb-4">
                  <i className="fas fa-university me-2 text-primary"></i>
                  معلومات المحكمة والقضية
                </h4>
                
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-university me-2"></i>{t.dashboard.court} *
                      </Form.Label>
                      <Form.Select
                        name="court"
                        value={sessionData.court}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        required
                      >
                        <option value="">اختر المحكمة</option>
                        {courtOptions.map(court => (
                          <option key={court} value={court}>{court}</option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-hashtag me-2"></i>{t.dashboard.baseNumber} *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="baseNumber"
                        value={sessionData.baseNumber}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أدخل رقم الأساس"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-calendar-minus me-2"></i>{t.dashboard.previousSession}
                      </Form.Label>
                      <Form.Control
                        type="date"
                        name="previousSession"
                        value={sessionData.previousSession}
                        onChange={handleInputChange}
                        className="form-control-custom"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-calendar-plus me-2"></i>{t.dashboard.nextSession} *
                      </Form.Label>
                      <Form.Control
                        type="date"
                        name="nextSession"
                        value={sessionData.nextSession}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-clock me-2"></i>وقت الجلسة
                      </Form.Label>
                      <Form.Control
                        type="time"
                        name="sessionTime"
                        value={sessionData.sessionTime}
                        onChange={handleInputChange}
                        className="form-control-custom"
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>

              {/* Parties Information Section */}
              <div className="mb-5">
                <h4 className="mb-4">
                  <i className="fas fa-users me-2 text-primary"></i>
                  معلومات الأطراف
                </h4>
                
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-user-tie me-2"></i>{t.dashboard.client} *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="client"
                        value={sessionData.client}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="اسم الموكل"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-user-times me-2"></i>{t.dashboard.opponent}
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="opponent"
                        value={sessionData.opponent}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="اسم الخصم"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-exclamation-triangle me-2"></i>{t.dashboard.postponementReason}
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        name="postponementReason"
                        value={sessionData.postponementReason}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="سبب التأجيل (إن وجد)"
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>

              {/* Additional Notes Section */}
              <div className="mb-5">
                <h4 className="mb-4">
                  <i className="fas fa-sticky-note me-2 text-primary"></i>
                  ملاحظات إضافية
                </h4>
                
                <Row>
                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-file-alt me-2"></i>ملاحظات الجلسة
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        name="notes"
                        value={sessionData.notes}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أي ملاحظات أو تفاصيل إضافية للجلسة..."
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>

              {/* Action Buttons */}
              <div className="d-flex justify-content-between align-items-center">
                <Button 
                  variant="secondary" 
                  onClick={handleCancel}
                  className="btn-secondary-custom"
                >
                  <i className="fas fa-times me-2"></i>
                  إلغاء
                </Button>
                
                <div>
                  <Button 
                    type="button"
                    variant="outline-light"
                    className="me-3"
                    onClick={resetForm}
                  >
                    <i className="fas fa-redo me-2"></i>
                    إعادة تعيين
                  </Button>
                  
                  <Button 
                    type="submit" 
                    className="btn-primary-custom pulse-effect"
                  >
                    <i className="fas fa-save me-2"></i>
                    حفظ الجلسة
                  </Button>
                </div>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default AddSession;

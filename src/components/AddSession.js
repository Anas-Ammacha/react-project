import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Navbar, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaBalanceScale, FaArrowLeft, FaInfoCircle, FaUniversity, FaHashtag, FaCalendarAlt, FaCalendarPlus, FaStickyNote, FaSave, FaTimes } from 'react-icons/fa';

const AddSession = () => {
  const navigate = useNavigate();
  
  const [sessionData, setSessionData] = useState({
    caseReference: '',
    sessionTitle: '',
    sessionDate: '',
    courtName: '',
    courtroom: '',
    sessionResult: '',
    judgeComments: '',
    lawyerNotes: '',
    postponedToDate: '',
    postponementReason: ''
  });

  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('success');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const courts = [
    'المحكمة العامة بالرياض',
    'محكمة الأحوال الشخصية',
    'المحكمة التجارية',
    'المحكمة الجزائية',
    'المحكمة الإدارية',
    'محكمة الاستئناف'
  ];


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSessionData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowAlert(false);
    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      
      const payload = {
        caseReference: sessionData.caseReference,
        sessionTitle: sessionData.sessionTitle,
        sessionDate: new Date(sessionData.sessionDate).toISOString(),
        courtName: sessionData.courtName || null,
        courtroom: sessionData.courtroom ? parseInt(sessionData.courtroom) : null,
        sessionResult: sessionData.sessionResult || null,
        judgeComments: sessionData.judgeComments || null,
        lawyerNotes: sessionData.lawyerNotes || null,
        postponedToDate: sessionData.postponedToDate ? new Date(sessionData.postponedToDate).toISOString() : null,
        postponementReason: sessionData.postponementReason || null
      };

      const response = await fetch('https://localhost:7021/api/CourtSessios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        let errorMessage = 'فشل في إضافة الجلسة';
        try {
          const errorData = await response.json();
          if (errorData.errors) {
            errorMessage = Object.values(errorData.errors).flat().join(', ');
          } else if (errorData.title) {
            errorMessage = errorData.title;
          }
        } catch {
          const textError = await response.text();
          if (textError) errorMessage = textError;
        }
        throw new Error(errorMessage);
      }

      setAlertMessage('تم إضافة الجلسة بنجاح');
      setAlertType('success');
      setShowAlert(true);

      setTimeout(() => {
        navigate('/calendar');
      }, 2000);
    } catch (error) {
      setAlertMessage(error.message || 'حدث خطأ أثناء إضافة الجلسة');
      setAlertType('danger');
      setShowAlert(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackToCalendar = () => navigate('/calendar');

  return (
    <div className="rtl-arabic arabic-text">
      <Navbar className="navbar-custom" expand="lg" fixed="top">
        <Container>
          <Navbar.Brand className="navbar-brand-custom d-flex align-items-center">
            <FaBalanceScale className="me-2" />
            موازين
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Button 
                variant="outline-light" 
                size="sm"
                onClick={handleBackToCalendar}
              >
                <FaArrowLeft />
                العودة إلى التقويم
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="pt-5 mt-4 pb-5">
        <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="brand-title">
            <FaCalendarPlus className="me-2" />
            إضافة جلسة جديدة
          </h2>
          <p className="lead text-light opacity-75">
            أدخل تفاصيل الجلسة الجديدة في النموذج أدناه
          </p>
        </div>

        {showAlert && (
          <Alert 
            variant={alertType} 
            className="mb-4"
            onClose={() => setShowAlert(false)}
            dismissible
          >
            {alertMessage}
          </Alert>
        )}

        <Row className="justify-content-center">
          <Col lg={10}>
            <Card className="glass-card" data-aos="fade-up">
              <Card.Body className="p-4">
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Label className="form-label">
                        <FaHashtag className="me-2" />
                        رقم القضية *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="caseReference"
                        value={sessionData.caseReference}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="مثال: أس/12345/2024"
                        required
                        disabled={isSubmitting}
                      />
                    </Col>

                    <Col md={6} className="mb-3">
                      <Form.Label className="form-label">
                        <FaInfoCircle className="me-2" />
                        عنوان الجلسة *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="sessionTitle"
                        value={sessionData.sessionTitle}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أدخل عنوان الجلسة"
                        required
                        disabled={isSubmitting}
                      />
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Label className="form-label">
                        <FaCalendarAlt className="me-2" />
                        تاريخ الجلسة *
                      </Form.Label>
                      <Form.Control
                        type="datetime-local"
                        name="sessionDate"
                        value={sessionData.sessionDate}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        required
                        disabled={isSubmitting}
                      />
                    </Col>

                    <Col md={6} className="mb-3">
                      <Form.Label className="form-label">
                        <FaUniversity className="me-2" />
                        اسم المحكمة
                      </Form.Label>
                      <Form.Select
                        name="courtName"
                        value={sessionData.courtName}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        disabled={isSubmitting}
                      >
                        <option value="">اختر المحكمة</option>
                        {courts.map((court, index) => (
                          <option key={index} value={court}>{court}</option>
                        ))}
                      </Form.Select>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Label className="form-label">
                        رقم القاعة
                      </Form.Label>
                      <Form.Control
                        type="number"
                        name="courtroom"
                        value={sessionData.courtroom}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أدخل رقم القاعة"
                        disabled={isSubmitting}
                      />
                    </Col>

                    <Col md={6} className="mb-3">
                      <Form.Label className="form-label">
                        نتيجة الجلسة
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="sessionResult"
                        value={sessionData.sessionResult}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أدخل نتيجة الجلسة"
                        disabled={isSubmitting}
                      />
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Label className="form-label">
                        <FaCalendarPlus className="me-2" />
                        تاريخ الجلسة المؤجلة
                      </Form.Label>
                      <Form.Control
                        type="datetime-local"
                        name="postponedToDate"
                        value={sessionData.postponedToDate}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        disabled={isSubmitting}
                      />
                    </Col>

                    <Col md={6} className="mb-3">
                      <Form.Label className="form-label">
                        سبب التأجيل
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="postponementReason"
                        value={sessionData.postponementReason}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أدخل سبب التأجيل"
                        disabled={isSubmitting}
                      />
                    </Col>
                  </Row>

                  <Row>
                    <Col md={12} className="mb-3">
                      <Form.Label className="form-label">
                        تعليقات القاضي
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        name="judgeComments"
                        value={sessionData.judgeComments}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        rows={3}
                        placeholder="أدخل تعليقات القاضي"
                        disabled={isSubmitting}
                      />
                    </Col>
                  </Row>

                  <Row>
                    <Col md={12} className="mb-4">
                      <Form.Label className="form-label">
                        <FaStickyNote className="me-2" />
                        ملاحظات المحامي
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        name="lawyerNotes"
                        value={sessionData.lawyerNotes}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        rows={3}
                        placeholder="أدخل ملاحظات المحامي"
                        disabled={isSubmitting}
                      />
                    </Col>
                  </Row>

                  <div className="d-flex justify-content-between gap-3">
                    <Button 
                      variant="secondary" 
                      onClick={handleBackToCalendar}
                      className="btn-secondary-custom d-flex align-items-center"
                      disabled={isSubmitting}
                    >
                      <FaTimes className="me-2" />
                      إلغاء
                    </Button>
                    <Button 
                      type="submit"
                      className="btn-primary-custom d-flex align-items-center"
                      disabled={isSubmitting}
                    >
                      <FaSave className="me-2" />
                      {isSubmitting ? 'جاري الحفظ...' : 'حفظ الجلسة'}
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AddSession;

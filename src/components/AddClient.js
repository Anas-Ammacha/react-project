import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const AddClient = () => {
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('success');
  
  const [clientData, setClientData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);


  const handleInputChange = (e) => {  
    const { name, value } = e.target;
    setClientData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!clientData.firstName.trim() || !clientData.lastName.trim()) {
      setAlertMessage('يرجى إدخال الاسم الأول والاسم الأخير');
      setAlertType('danger');
      setShowAlert(true);
      return false;
    }
    if (!clientData.phoneNumber.trim()) {
      setAlertMessage('يرجى إدخال رقم الهاتف');
      setAlertType('danger');
      setShowAlert(true);
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowAlert(false);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        throw new Error('الرجاء تسجيل الدخول أولاً');
      }
      
      const clientPayload = {
        ...clientData,
        createdDate: new Date().toISOString()
      };

      const response = await fetch('https://localhost:7021/api/Clients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(clientPayload)
      });

      if (response.status === 401) { //اذا انتهت مدة الجلسة بيرجعني للوج ان 
        // Token expired - redirect to login
        localStorage.removeItem('token');
        localStorage.removeItem('userInfo');
        localStorage.removeItem('userEmail');
        navigate('/login');
        return;
      }

      if (!response.ok) {
        let errorMessage = 'فشل في إضافة العميل';
        const textError = await response.text();
        try {
          const errorData = JSON.parse(textError);
          if (errorData.errors) {
            errorMessage = Object.values(errorData.errors).flat().join(', ');
          } else if (errorData.title) {
            errorMessage = errorData.title;
          } else if (errorData.message) {
            errorMessage = errorData.message;
          }
        } catch {
          if (textError) errorMessage = textError;
        }
        throw new Error(errorMessage);
      }

      const newClient = await response.json();

      setAlertMessage(`تم إضافة العميل ${clientData.firstName} ${clientData.lastName} بنجاح`);
      setAlertType('success');
      setShowAlert(true);

      setTimeout(() => {
        navigate('/profile', { state: { refresh: Date.now() } });
      }, 2000);
    } catch (error) {
      setAlertMessage(error.message || 'حدث خطأ أثناء إضافة العميل');
      setAlertType('danger');
      setShowAlert(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => navigate('/profile');

  return (
    <div className="rtl-arabic arabic-text">
      <Container className="pt-5 mt-4 pb-5">
        <div className="text-center mb-5">
          <h2 className="brand-title">
            <i className="fas fa-user-plus me-3"></i>
            إضافة عميل جديد
          </h2>
          <p className="lead text-light opacity-75">
            أدخل معلومات العميل وتفاصيل القضية
          </p>
        </div>

        {showAlert && (
          <Alert 
            variant={alertType} 
            className="mb-4" 
            dismissible 
            onClose={() => setShowAlert(false)}
          >
            <i className={`fas ${alertType === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'} me-2`}></i>
            {alertMessage}
          </Alert>
        )}

        <Card className="glass-card">
          <Card.Body className="p-4">
            <Form onSubmit={handleSubmit}>
              <div className="mb-4">
                <h4 className="mb-4">
                  <i className="fas fa-user me-2 text-primary"></i>
                  المعلومات الشخصية
                </h4>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-user me-2"></i>الاسم الأول *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="firstName"
                        value={clientData.firstName}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أدخل الاسم الأول"
                        required
                        disabled={isSubmitting}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-user me-2"></i>اسم العائلة *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="lastName"
                        value={clientData.lastName}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أدخل اسم العائلة"
                        required
                        disabled={isSubmitting}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-phone me-2"></i>رقم الهاتف
                      </Form.Label>
                      <Form.Control
                        type="tel"
                        name="phoneNumber"
                        value={clientData.phoneNumber}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أدخل رقم الهاتف"
                        disabled={isSubmitting}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>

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
                    onClick={() => {
                      setClientData({
                        firstName: '',
                        lastName: '',
                        phoneNumber: ''
                      });
                      setShowAlert(false);
                    }}
                    disabled={isSubmitting}
                  >
                    <i className="fas fa-redo me-2"></i>
                    إعادة تعيين النموذج
                  </Button>

                  <Button 
                    type="submit" 
                    className="btn-primary-custom pulse-effect"
                    disabled={isSubmitting}
                  >
                    <i className={`fas ${isSubmitting ? 'fa-spinner fa-spin' : 'fa-save'} me-2`}></i>
                    {isSubmitting ? 'جاري الإضافة...' : 'إضافة العميل'}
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

export default AddClient;

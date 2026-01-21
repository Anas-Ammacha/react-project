import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { FaBalanceScale, FaSignInAlt, FaUserPlus, FaUser, FaEnvelope, FaLock, FaPhone, FaMapMarkerAlt, FaExclamationTriangle } from 'react-icons/fa';


const LoginPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
    userName: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    city: ''
  });
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.userName || !formData.password) {
      setAlertMessage('يرجى ملء جميع الحقول المطلوبة');
      setShowAlert(true);
      return false;
    }

    if (!isLogin) {
      if (formData.password !== formData.confirmPassword) {
        setAlertMessage('كلمات المرور غير متطابقة');
        setShowAlert(true);
        return false;
      }
      if (!formData.firstName || !formData.lastName || !formData.phoneNumber || !formData.city) {
        setAlertMessage('يرجى ملء جميع الحقول المطلوبة');
        setShowAlert(true);
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowAlert(false);

    if (!validateForm()) return;

    setLoading(true);
    try {
      if (isLogin) {
        // Login API call
        const response = await fetch('https://localhost:7021/api/Auth/Login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            userName: formData.userName,
            password: formData.password
          })
        });

        if (response.ok) {
          const data = await response.json();
          localStorage.setItem('token', data.jwtToken);
          localStorage.setItem('userEmail', formData.userName);
          localStorage.setItem('userRole', data.role || 'Lawyer');
          // Save user info from login response
          localStorage.setItem('userInfo', JSON.stringify({
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            phoneNumber: data.phoneNumber,
            city: data.city,
            role: data.role
          }));
          onLogin(data.role);
        } else {
          const errorText = await response.text();
          setAlertMessage(errorText || 'خطأ في اسم المستخدم أو كلمة المرور');
          setShowAlert(true);
        }
      } else {
        // Register API call
        const response = await fetch('https://localhost:7021/api/Auth/Register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            userName: formData.userName,
            email: formData.userName,
            firstName: formData.firstName,
            lastName: formData.lastName,
            phoneNumber: formData.phoneNumber,
            city: formData.city,
            password: formData.password
          })
        });

        if (response.ok) {
          // Save user info to localStorage for profile display
          localStorage.setItem('userInfo', JSON.stringify({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.userName,
            phoneNumber: formData.phoneNumber,
            city: formData.city
          }));
          setAlertMessage('تم التسجيل بنجاح. يرجى تسجيل الدخول.');
          setShowAlert(true);
          setIsLogin(true);
          setFormData(prev => ({
            ...prev,
            password: '',
            confirmPassword: ''
          }));
        } else {
          const errorData = await response.json();
          const errorMessage = errorData.errors ? errorData.errors.map(e => e.description).join(', ') : 'حدث خطأ أثناء التسجيل';
          setAlertMessage(errorMessage);
          setShowAlert(true);
        }
      }
    } catch (error) {
      console.error('Error:', error);
      setAlertMessage('حدث خطأ في الاتصال بالخادم');
      setShowAlert(true);
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      userName: '',
      password: '',
      confirmPassword: '',
      firstName: '',
      lastName: '',
      phoneNumber: '',
      city: ''
    });
    setShowAlert(false);
  };

  return (
    <div className="rtl-arabic arabic-text login-page">
      <Container fluid className="min-vh-100 d-flex align-items-center justify-content-center py-5">
        <Row className="w-100 justify-content-center">
          <Col lg={5} md={7} sm={9}>
            <div className="text-center mb-5" data-aos="fade-down">
              <div className="brand-title">
                <FaBalanceScale className="me-3" />
                <span>موازين</span>
              </div>
              <p className="lead text-white">إدارة محترفة للقضايا القانونية</p>
            </div>

            <Card className="glass-card" data-aos="fade-up" data-aos-delay="200">
              <Card.Body className="p-4">
                <div className="text-center mb-4">
                  <h3 className="mb-3 text-primary">
                    {isLogin ? (
                      <><FaSignInAlt className="me-2" /> مرحباً بعودتك</>
                    ) : (
                      <><FaUserPlus className="me-2" /> انضم لمحترف القانون</>
                    )}
                  </h3>
                  <p className="text-muted">
                    {isLogin ? 'سجل دخولك لإدارة قضاياك' : 'أنشئ حسابك المهني'}
                  </p>
                </div>

                {showAlert && (
                  <Alert variant="danger" className="mb-3 d-flex align-items-center rounded-3" data-aos="shake">
                    <FaExclamationTriangle className="me-2" />
                    <span>{alertMessage}</span>
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  {!isLogin && (
                    <Row>
                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label>
                            <FaUser className="me-2 text-primary" />الاسم الأول *
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            className="form-control-custom"
                            placeholder="أدخل الاسم الأول"
                            required={!isLogin}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label>
                            <FaUser className="me-2 text-primary" />الاسم الأخير *
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            className="form-control-custom"
                            placeholder="أدخل الاسم الأخير"
                            required={!isLogin}
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                  )}

                  <Row>
                    <Col md={12} className="mb-3">
                      <Form.Group>
                        <Form.Label>
                          <FaEnvelope className="me-2 text-primary" />البريد الإلكتروني *
                        </Form.Label>
                        <Form.Control
                          type="email"
                          name="userName"
                          value={formData.userName}
                          onChange={handleInputChange}
                          className="form-control-custom"
                          placeholder="أدخل البريد الإلكتروني"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  {!isLogin && (
                    <Row>
                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label>
                            <FaPhone className="me-2 text-primary" />رقم الجوال *
                          </Form.Label>
                          <Form.Control
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            className="form-control-custom"
                            placeholder="أدخل رقم الجوال"
                            required={!isLogin}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label>
                            <FaMapMarkerAlt className="me-2 text-primary" />المدينة *
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            className="form-control-custom"
                            placeholder="أدخل المدينة"
                            required={!isLogin}
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                  )}

                  <Row>
                    <Col md={isLogin ? 12 : 6} className="mb-3">
                      <Form.Group>
                        <Form.Label>
                          <FaLock className="me-2 text-primary" />كلمة المرور
                        </Form.Label>
                        <Form.Control
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="form-control-custom"
                          placeholder="أدخل كلمة المرور"
                          required
                        />
                      </Form.Group>
                    </Col>
                    {!isLogin && (
                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label>
                            <FaLock className="me-2 text-primary" />تأكيد كلمة المرور
                          </Form.Label>
                          <Form.Control
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            className="form-control-custom"
                            placeholder="أكد كلمة المرور"
                            required={!isLogin}
                          />
                        </Form.Group>
                      </Col>
                    )}
                  </Row>

                  <div className="d-grid gap-2 mb-4">
                    <Button 
                      type="submit" 
                      className="btn-primary-custom w-100"
                      size="lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          جاري المعالجة...
                        </>
                      ) : (
                        <>
                          <i className={`fas ${isLogin ? 'fa-sign-in-alt' : 'fa-user-plus'} me-2`}></i>
                          {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب'}
                        </>
                      )}
                    </Button>
                    
                    {isLogin && (
                      <Button 
                        variant="outline-primary"
                        className="w-100"
                        size="lg"
                        onClick={toggleMode}
                      >
                        <i className="fas fa-user-plus me-2"></i>
                        إنشاء حساب جديد
                      </Button>
                    )}
                    
                    {!isLogin && (
                      <Button 
                        variant="outline-secondary"
                        className="w-100"
                        size="lg"
                        onClick={toggleMode}
                      >
                        <i className="fas fa-sign-in-alt me-2"></i>
                        العودة لتسجيل الدخول
                      </Button>
                    )}
                  </div>
                </Form>
              </Card.Body>
            </Card>

            <div className="text-center mt-4 opacity-75" data-aos="fade-up" data-aos-delay="400">
              <small className="text-light">
                <i className="fas fa-shield-alt me-2"></i>
                آمن • مهني • موثوق من قبل المهنيين القانونيين
              </small>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LoginPage;

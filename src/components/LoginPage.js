import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import arabicTranslations from '../translations/arabic';

const LoginPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const t = arabicTranslations; // Translation object
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    barNumber: '',
    firm: ''
  });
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
    if (!formData.email || !formData.password) {
      setAlertMessage(t.login.fillRequiredFields);
      setShowAlert(true);
      return false;
    }

    if (!isLogin) {
      if (formData.password !== formData.confirmPassword) {
        setAlertMessage(t.login.passwordsNoMatch);
        setShowAlert(true);
        return false;
      }
      if (!formData.fullName || !formData.barNumber) {
        setAlertMessage(t.login.fillRequiredFields);
        setShowAlert(true);
        return false;
      }
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowAlert(false);

    if (validateForm()) {
      // Simulate authentication
      setTimeout(() => {
        onLogin();
      }, 500);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      fullName: '',
      barNumber: '',
      firm: ''
    });
    setShowAlert(false);
  };

  return (
    <div className="rtl-arabic arabic-text">
      <Container fluid className="min-vh-100 d-flex align-items-center justify-content-center py-5">
        <Row className="w-100 justify-content-center">
          <Col lg={5} md={7} sm={9}>
            <div className="text-center mb-5" data-aos="fade-down">
              <div className="brand-title">
                <i className="fas fa-balance-scale me-3"></i>
                {t.appName}
              </div>
              <p className="lead text-light">{t.tagline}</p>
            </div>

          <Card className="glass-card" data-aos="fade-up" data-aos-delay="200">
            <Card.Body className="p-4">
              <div className="text-center mb-4">
                <h3 className="mb-3">
                  <i className={`fas ${isLogin ? 'fa-sign-in-alt' : 'fa-user-plus'} me-2`}></i>
                  {isLogin ? t.login.welcomeBack : t.login.joinLegalPro}
                </h3>
                <p className="text-light opacity-75">
                  {isLogin ? t.login.signInMessage : t.login.createAccountMessage}
                </p>
              </div>

              {showAlert && (
                <Alert variant="danger" className="mb-3" data-aos="shake">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  {alertMessage}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                {!isLogin && (
                  <Row>
                    <Col md={12} className="mb-3">
                      <Form.Group>
                        <Form.Label className="text-light">
                          <i className="fas fa-user me-2"></i>{t.login.fullName}
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="form-control-custom"
                          placeholder={t.login.fullNamePlaceholder}
                          required={!isLogin}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                )}

                <Row>
                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-envelope me-2"></i>{t.login.emailAddress}
                      </Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.login.emailPlaceholder}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                {!isLogin && (
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label className="text-light">
                          <i className="fas fa-id-card me-2"></i>{t.login.barNumber}
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="barNumber"
                          value={formData.barNumber}
                          onChange={handleInputChange}
                          className="form-control-custom"
                          placeholder={t.login.barNumberPlaceholder}
                          required={!isLogin}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label className="text-light">
                          <i className="fas fa-building me-2"></i>{t.login.lawFirm}
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="firm"
                          value={formData.firm}
                          onChange={handleInputChange}
                          className="form-control-custom"
                          placeholder={t.login.firmPlaceholder}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                )}

                <Row>
                  <Col md={isLogin ? 12 : 6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-lock me-2"></i>{t.login.password}
                      </Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.login.passwordPlaceholder}
                        required
                      />
                    </Form.Group>
                  </Col>
                  {!isLogin && (
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label className="text-light">
                          <i className="fas fa-lock me-2"></i>{t.login.confirmPassword}
                        </Form.Label>
                        <Form.Control
                          type="password"
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          className="form-control-custom"
                          placeholder={t.login.confirmPasswordPlaceholder}
                          required={!isLogin}
                        />
                      </Form.Group>
                    </Col>
                  )}
                </Row>

                <div className="d-grid gap-2 mb-4">
                  <Button 
                    type="submit" 
                    className="btn-primary-custom pulse-effect"
                    size="lg"
                  >
                    <i className={`fas ${isLogin ? 'fa-sign-in-alt' : 'fa-user-plus'} me-2`}></i>
                    {isLogin ? t.login.signIn : t.login.createAccount}
                  </Button>
                </div>

                <div className="text-center">
                  <p className="text-light opacity-75 mb-2">
                    {isLogin ? t.login.noAccount : t.login.hasAccount}
                  </p>
                  <Button 
                    variant="link" 
                    onClick={toggleMode}
                    className="btn-secondary-custom"
                  >
                    {isLogin ? t.login.createNewAccount : t.login.signInInstead}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>

          <div className="text-center mt-4 opacity-75" data-aos="fade-up" data-aos-delay="400">
            <small className="text-light">
              <i className="fas fa-shield-alt me-2"></i>
              {t.login.secureMessage}
            </small>
          </div>
        </Col>
      </Row>
    </Container>
    </div>
  );
};

export default LoginPage;

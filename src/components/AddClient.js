import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Navbar, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import arabicTranslations from '../translations/arabic';

const AddClient = () => {
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('success');
  const t = arabicTranslations; // Translation object
  
  const [clientData, setClientData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    caseType: '',
    caseDescription: '',
    priority: 'Medium',
    referralSource: '',
    notes: '',
    emergencyContact: '',
    emergencyPhone: ''
  });

  const caseTypes = [
    'Corporate Law',
    'Family Law',
    'Criminal Defense',
    'Real Estate',
    'Personal Injury',
    'Employment Law',
    'Immigration',
    'Bankruptcy',
    'Intellectual Property',
    'Tax Law'
  ];

  const getCaseTypeText = (type) => {
    return t.caseTypes[type] || type;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setClientData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const required = ['firstName', 'lastName', 'email', 'phone', 'caseType', 'caseDescription'];
    const missing = required.filter(field => !clientData[field].trim());
    
    if (missing.length > 0) {
      setAlertMessage(t.addClient.fillRequiredFields.replace('{fields}', missing.join(', ')));
      setAlertType('danger');
      setShowAlert(true);
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(clientData.email)) {
      setAlertMessage(t.addClient.invalidEmail);
      setAlertType('danger');
      setShowAlert(true);
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowAlert(false);

    if (validateForm()) {
      // Generate client ID
      const clientId = 'CLT' + String(Date.now()).slice(-6);
      
      // Simulate saving client data
      const newClient = {
        ...clientData,
        id: clientId,
        status: 'Active',
        dateAdded: new Date().toISOString()
      };

      // Show success message
      setAlertMessage(t.addClient.clientAddedSuccess.replace('{name}', `${clientData.firstName} ${clientData.lastName}`).replace('{id}', clientId));
      setAlertType('success');
      setShowAlert(true);

      // Reset form after 2 seconds and navigate back
      setTimeout(() => {
        navigate('/profile');
      }, 2000);
    }
  };

  const handleCancel = () => {
    navigate('/profile');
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
                {t.nav.backToProfile}
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="pt-5 mt-4 pb-5">
        <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="brand-title">
            <i className="fas fa-user-plus me-3"></i>
            {t.addClient.title}
          </h2>
          <p className="lead text-light opacity-75">
            {t.addClient.subtitle}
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
            <i className={`fas ${alertType === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'} me-2`}></i>
            {alertMessage}
          </Alert>
        )}

        <Card className="glass-card" data-aos="fade-up">
          <Card.Body className="p-4">
            <Form onSubmit={handleSubmit}>
              {/* Personal Information Section */}
              <div className="mb-5">
                <h4 className="mb-4">
                  <i className="fas fa-user me-2 text-primary"></i>
                  {t.addClient.personalInfo}
                </h4>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-user me-2"></i>{t.addClient.firstName} {t.required}
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="firstName"
                        value={clientData.firstName}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.firstNamePlaceholder}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-user me-2"></i>{t.addClient.lastName} {t.required}
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="lastName"
                        value={clientData.lastName}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.lastNamePlaceholder}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-envelope me-2"></i>{t.addClient.emailAddress} {t.required}
                      </Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={clientData.email}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.emailPlaceholder}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-phone me-2"></i>{t.addClient.phoneNumber} {t.required}
                      </Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={clientData.phone}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.phonePlaceholder}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>

              {/* Address Information Section */}
              <div className="mb-5">
                <h4 className="mb-4">
                  <i className="fas fa-map-marker-alt me-2 text-primary"></i>
                  {t.addClient.addressInfo}
                </h4>
                <Row>
                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-home me-2"></i>{t.addClient.streetAddress}
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="address"
                        value={clientData.address}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.addressPlaceholder}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={4} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-city me-2"></i>{t.addClient.city}
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="city"
                        value={clientData.city}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.cityPlaceholder}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-flag me-2"></i>{t.addClient.state}
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="state"
                        value={clientData.state}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.statePlaceholder}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-mail-bulk me-2"></i>{t.addClient.zipCode}
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="zipCode"
                        value={clientData.zipCode}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.zipPlaceholder}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>

              {/* Case Information Section */}
              <div className="mb-5">
                <h4 className="mb-4">
                  <i className="fas fa-briefcase me-2 text-primary"></i>
                  {t.addClient.caseInfo}
                </h4>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-gavel me-2"></i>{t.addClient.caseType} {t.required}
                      </Form.Label>
                      <Form.Select
                        name="caseType"
                        value={clientData.caseType}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        required
                      >
                        <option value="">{t.addClient.selectCaseType}</option>
                        {caseTypes.map(type => (
                          <option key={type} value={type}>{getCaseTypeText(type)}</option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-exclamation-circle me-2"></i>{t.addClient.priorityLevel}
                      </Form.Label>
                      <Form.Select
                        name="priority"
                        value={clientData.priority}
                        onChange={handleInputChange}
                        className="form-control-custom"
                      >
                        <option value="Low">{t.addClient.lowPriority}</option>
                        <option value="Medium">{t.addClient.mediumPriority}</option>
                        <option value="High">{t.addClient.highPriority}</option>
                        <option value="Urgent">{t.addClient.urgent}</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-file-alt me-2"></i>{t.addClient.caseDescription} {t.required}
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        name="caseDescription"
                        value={clientData.caseDescription}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.caseDescriptionPlaceholder}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>

              {/* Additional Information Section */}
              <div className="mb-5">
                <h4 className="mb-4">
                  <i className="fas fa-info-circle me-2 text-primary"></i>
                  {t.addClient.additionalInfo}
                </h4>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-handshake me-2"></i>{t.addClient.referralSource}
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="referralSource"
                        value={clientData.referralSource}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.referralPlaceholder}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-user-friends me-2"></i>{t.addClient.emergencyContact}
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="emergencyContact"
                        value={clientData.emergencyContact}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.emergencyContactPlaceholder}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-phone-alt me-2"></i>{t.addClient.emergencyPhone}
                      </Form.Label>
                      <Form.Control
                        type="tel"
                        name="emergencyPhone"
                        value={clientData.emergencyPhone}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.emergencyPhonePlaceholder}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-sticky-note me-2"></i>{t.addClient.additionalNotes}
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        name="notes"
                        value={clientData.notes}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder={t.addClient.notesPlaceholder}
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
                  {t.addClient.cancel}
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
                        email: '',
                        phone: '',
                        address: '',
                        city: '',
                        state: '',
                        zipCode: '',
                        caseType: '',
                        caseDescription: '',
                        priority: 'Medium',
                        referralSource: '',
                        notes: '',
                        emergencyContact: '',
                        emergencyPhone: ''
                      });
                      setShowAlert(false);
                    }}
                  >
                    <i className="fas fa-redo me-2"></i>
                    {t.addClient.resetForm}
                  </Button>
                  
                  <Button 
                    type="submit" 
                    className="btn-primary-custom pulse-effect"
                  >
                    <i className="fas fa-save me-2"></i>
                    {t.addClient.addClient}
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

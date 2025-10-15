import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge, Navbar, Nav, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import arabicTranslations from '../translations/arabic';

const LawyerProfile = ({ onLogout }) => {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const t = arabicTranslations; // Translation object
  
  // Sample lawyer data (Arabic names)
  const [lawyerInfo] = useState({
    fullName: 'سارة أحمد الزهراني',
    barNumber: 'SA12345',
    firm: 'مكتب الزهراني وشركاه للمحاماة',
    email: 'sarah.alzahrani@lawfirm.com',
    phone: '+966 50 123 4567',
    specialization: 'قانون الشركات، قانون الأسرة',
    experience: '12 سنة',
    cases: 156,
    clientsSatisfied: 142
  });

  // Sample clients data (Arabic names)
  const [clients, setClients] = useState([
    {
      id: 'CLT001',
      name: 'أحمد محمد العلي',
      type: 'Corporate Law',
      status: 'Active',
      dateAdded: '2024-01-15'
    },
    {
      id: 'CLT002',
      name: 'فاطمة سالم الأحمد',
      type: 'Family Law',
      status: 'Pending',
      dateAdded: '2024-02-10'
    },
    {
      id: 'CLT003',
      name: 'محمد عبدالله القحطاني',
      type: 'Criminal Defense',
      status: 'Completed',
      dateAdded: '2024-01-20'
    },
    {
      id: 'CLT004',
      name: 'نورا خالد المطيري',
      type: 'Real Estate',
      status: 'Active',
      dateAdded: '2024-02-28'
    },
    {
      id: 'CLT005',
      name: 'عبدالرحمن سعد البقمي',
      type: 'Personal Injury',
      status: 'Pending',
      dateAdded: '2024-03-05'
    }
  ]);

  const handleAddClient = () => {
    navigate('/add-client');
  };

  const handleLogout = () => {
    setShowLogoutModal(false);
    onLogout();
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      'Active': 'status-active',
      'Pending': 'status-pending',
      'Completed': 'status-completed'
    };
    return `status-badge ${statusMap[status] || 'status-pending'}`;
  };

  const getStatusText = (status) => {
    return t.statuses[status] || status;
  };

  const getCaseTypeText = (type) => {
    return t.caseTypes[type] || type;
  };

  const getTypeIcon = (type) => {
    const iconMap = {
      'Corporate': 'fa-building',
      'Family Law': 'fa-home',
      'Criminal Defense': 'fa-gavel',
      'Real Estate': 'fa-key',
      'Personal Injury': 'fa-user-injured'
    };
    return iconMap[type] || 'fa-briefcase';
  };

  useEffect(() => {
    // Initialize AOS for animations
    if (window.AOS) {
      window.AOS.refresh();
    }
  }, []);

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
              <Nav.Link className="text-light me-3">
                <i className="fas fa-user me-2"></i>
                {lawyerInfo.fullName}
              </Nav.Link>
              <Button 
                variant="outline-light" 
                size="sm"
                onClick={() => setShowLogoutModal(true)}
              >
                <i className="fas fa-sign-out-alt me-2"></i>
                {t.nav.logout}
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="pt-5 mt-4">
        <Row className="g-4">
          {/* Left Column - Lawyer Profile */}
          <Col lg={2}>
            <Card className="glass-card h-100" data-aos="fade-right">
              <Card.Body className="text-center">
                <div className="mb-4">
                  <div className="profile-avatar mb-3">
                    <i className="fas fa-user-tie fa-5x text-light opacity-75"></i>
                  </div>
                  <h3 className="mb-2">{lawyerInfo.fullName}</h3>
                  <p className="text-light opacity-75 mb-3">{lawyerInfo.firm}</p>
                  <Badge className="status-badge status-active">
                    <i className="fas fa-circle me-1"></i>
                    {t.profile.licensedAttorney}
                  </Badge>
                </div>

                <Row className="text-center mb-4">
                  <Col>
                    <div className="stat-item dark-card mb-2">
                      <h4 className="text-primary">{lawyerInfo.cases}</h4>
                      <small className="text-light opacity-75">{t.profile.totalCases}</small>
                    </div>
                  </Col>
                  <Col>
                    <div className="stat-item dark-card mb-2">
                      <h4 className="text-success">{lawyerInfo.clientsSatisfied}</h4>
                      <small className="text-light opacity-75">{t.profile.satisfiedClients}</small>
                    </div>
                  </Col>
                </Row>

                <div className="lawyer-details text-start">
                  <div className="detail-item mb-3">
                    <i className="fas fa-id-badge me-3 text-primary"></i>
                    <strong>{t.profile.barNumber}</strong> {lawyerInfo.barNumber}
                  </div>
                  <div className="detail-item mb-3">
                    <i className="fas fa-envelope me-3 text-primary"></i>
                    <strong>{t.profile.email}</strong> {lawyerInfo.email}
                  </div>
                  <div className="detail-item mb-3">
                    <i className="fas fa-phone me-3 text-primary"></i>
                    <strong>{t.profile.phone}</strong> {lawyerInfo.phone}
                  </div>
                  <div className="detail-item mb-3">
                    <i className="fas fa-graduation-cap me-3 text-primary"></i>
                    <strong>{t.profile.experience}</strong> {lawyerInfo.experience}
                  </div>
                  <div className="detail-item">
                    <i className="fas fa-briefcase me-3 text-primary"></i>
                    <strong>{t.profile.specialization}</strong> {lawyerInfo.specialization}
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Middle Column - Client Management */}
          <Col lg={8}>
            <Card className="glass-card h-100" data-aos="fade-up">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <h3 className="mb-1">
                      <i className="fas fa-users me-3"></i>
                      {t.profile.clientManagement}
                    </h3>
                    <p className="text-light opacity-75 mb-0">
                      {t.profile.manageTrackClients}
                    </p>
                  </div>
                  <Button 
                    className="btn-primary-custom pulse-effect"
                    onClick={handleAddClient}
                    title={t.profile.addNewClient}
                  >
                    <i className="fas fa-plus me-2"></i>
                    {t.profile.addNewClient}
                  </Button>
                </div>

                <div className="table-responsive">
                  <Table className="table-custom">
                    <thead>
                      <tr>
                        <th>
                          <i className="fas fa-hashtag me-2"></i>
                          {t.profile.clientId}
                        </th>
                        <th>
                          <i className="fas fa-user me-2"></i>
                          {t.profile.clientName}
                        </th>
                        <th>
                          <i className="fas fa-briefcase me-2"></i>
                          {t.profile.caseType}
                        </th>
                        <th>
                          <i className="fas fa-info-circle me-2"></i>
                          {t.profile.status}
                        </th>
                        <th>
                          <i className="fas fa-calendar me-2"></i>
                          {t.profile.dateAdded}
                        </th>
                        <th>
                          <i className="fas fa-cog me-2"></i>
                          {t.profile.actions}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {clients.map((client, index) => (
                        <tr key={client.id} data-aos="fade-up" data-aos-delay={index * 100}>
                          <td>
                            <code className="text-primary">{client.id}</code>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="fas fa-user-circle fa-2x me-3 text-primary opacity-75"></i>
                              <strong>{client.name}</strong>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className={`fas ${getTypeIcon(client.type)} me-2 text-primary`}></i>
                              {getCaseTypeText(client.type)}
                            </div>
                          </td>
                          <td>
                            <span className={getStatusBadge(client.status)}>
                              {getStatusText(client.status)}
                            </span>
                          </td>
                          <td className="text-light opacity-75 date-display">
                            {new Date(client.dateAdded).toLocaleDateString('ar-SA')}
                          </td>
                          <td>
                            <div className="btn-group" role="group">
                              <Button 
                                variant="outline-light" 
                                size="sm"
                                title={t.profile.viewDetails}
                              >
                                <i className="fas fa-eye"></i>
                              </Button>
                              <Button 
                                variant="outline-primary" 
                                size="sm"
                                title={t.profile.editClient}
                              >
                                <i className="fas fa-edit"></i>
                              </Button>
                              <Button 
                                variant="outline-danger" 
                                size="sm"
                                title={t.profile.deleteClient}
                              >
                                <i className="fas fa-trash"></i>
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>

                <div className="text-center mt-4">
                  <p className="text-light opacity-75">
                    <i className="fas fa-info-circle me-2"></i>
                    {t.profile.showingClients.replace('{count}', clients.length)} {clients.filter(c => c.status === 'Active').length}
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Right Column - Dashboard */}
          <Col lg={2}>
            <Card className="glass-card h-100" data-aos="fade-left">
              <Card.Body>
                <h4 className="mb-4 text-center">
                  <i className="fas fa-tachometer-alt me-2 text-primary"></i>
                  {t.dashboard.title}
                </h4>
                
                <div className="d-grid gap-3">
                  {/* Calendar Button */}
                  <Button 
                    className="btn-primary-custom d-flex align-items-center justify-content-center"
                    onClick={() => navigate('/calendar')}
                  >
                    <i className="fas fa-calendar-alt me-3"></i>
                    <span>{t.dashboard.calendar}</span>
                  </Button>
                  
                  {/* Latest Issues Button */}
                  <Button 
                    variant="outline-light"
                    className="d-flex align-items-center justify-content-center"
                    onClick={() => navigate('/latest-issues')}
                  >
                    <i className="fas fa-briefcase me-3"></i>
                    <span>{t.dashboard.latestIssues}</span>
                  </Button>
                  
                  {/* Latest Clients Button */}
                  <Button 
                    variant="outline-light"
                    className="d-flex align-items-center justify-content-center"
                    onClick={() => navigate('/latest-clients')}
                  >
                    <i className="fas fa-users me-3"></i>
                    <span>{t.dashboard.latestClients}</span>
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Logout Confirmation Modal */}
      <Modal 
        show={showLogoutModal} 
        onHide={() => setShowLogoutModal(false)}
        className="text-dark"
      >
        <Modal.Header closeButton className="bg-dark text-light">
          <Modal.Title>
            <i className="fas fa-sign-out-alt me-2"></i>
            {t.profile.confirmLogout}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark text-light">
          {t.profile.logoutConfirmMessage}
        </Modal.Body>
        <Modal.Footer className="bg-dark">
          <Button variant="secondary" onClick={() => setShowLogoutModal(false)}>
            {t.profile.cancel}
          </Button>
          <Button variant="primary" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt me-2"></i>
            {t.nav.logout}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default LawyerProfile;

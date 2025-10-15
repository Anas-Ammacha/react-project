import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Navbar, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import arabicTranslations from '../translations/arabic';

const LatestClients = () => {
  const navigate = useNavigate();
  const t = arabicTranslations;
  
  // Sample latest clients data
  const [latestClients] = useState([
    {
      id: 'CLT006',
      name: 'خالد عبدالعزيز السليم',
      email: 'khalid.saleem@email.com',
      phone: '+966 55 987 6543',
      type: 'Corporate Law',
      status: 'Active',
      dateAdded: '2024-03-10',
      city: 'الرياض',
      lastContact: '2024-03-10'
    },
    {
      id: 'CLT007',
      name: 'منى أحمد الغامدي',
      email: 'mona.ghamdi@email.com', 
      phone: '+966 50 876 5432',
      type: 'Family Law',
      status: 'Pending',
      dateAdded: '2024-03-09',
      city: 'جدة',
      lastContact: '2024-03-09'
    },
    {
      id: 'CLT008',
      name: 'عبدالله محمد الشهري',
      email: 'abdullah.shahri@email.com',
      phone: '+966 56 765 4321',
      type: 'Real Estate',
      status: 'Active',
      dateAdded: '2024-03-08',
      city: 'الدمام',
      lastContact: '2024-03-08'
    },
    {
      id: 'CLT009',
      name: 'سميرة علي القرني',
      email: 'samira.qarni@email.com',
      phone: '+966 54 654 3210',
      type: 'Employment Law',
      status: 'Completed',
      dateAdded: '2024-03-07',
      city: 'مكة المكرمة',
      lastContact: '2024-03-07'
    },
    {
      id: 'CLT010',
      name: 'بدر سعد الحربي',
      email: 'badr.harbi@email.com',
      phone: '+966 53 543 2109',
      type: 'Criminal Defense',
      status: 'Active',
      dateAdded: '2024-03-06',
      city: 'المدينة المنورة',
      lastContact: '2024-03-06'
    }
  ]);

  const getCaseTypeText = (type) => {
    return t.caseTypes[type] || type;
  };

  const getStatusText = (status) => {
    return t.statuses[status] || status;
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      'Active': 'status-active',
      'Pending': 'status-pending',
      'Completed': 'status-completed'
    };
    return `status-badge ${statusMap[status] || 'status-pending'}`;
  };

  const getTypeIcon = (type) => {
    const iconMap = {
      'Corporate Law': 'fa-building',
      'Family Law': 'fa-home',
      'Criminal Defense': 'fa-gavel',
      'Real Estate': 'fa-key',
      'Personal Injury': 'fa-user-injured',
      'Employment Law': 'fa-briefcase'
    };
    return iconMap[type] || 'fa-briefcase';
  };

  const handleBackToProfile = () => {
    navigate('/profile');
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
              <Button 
                variant="outline-light" 
                size="sm"
                onClick={handleBackToProfile}
              >
                <i className="fas fa-arrow-left me-2"></i>
                {t.nav.backToProfile}
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="pt-5 mt-4">
        {/* Page Header */}
        <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="brand-title">
            <i className="fas fa-users me-3"></i>
            {t.dashboard.latestClients}
          </h2>
          <p className="lead text-light opacity-75">
            آخر العملاء المضافين إلى النظام
          </p>
        </div>

        {/* Latest Clients Table */}
        <Row className="justify-content-center">
          <Col lg={12}>
            <Card className="glass-card" data-aos="fade-up">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="mb-0">
                    <i className="fas fa-user-plus me-3"></i>
                    قائمة العملاء الجدد
                  </h4>
                  <Button 
                    className="btn-primary-custom"
                    onClick={() => navigate('/add-client')}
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
                          <i className="fas fa-envelope me-2"></i>
                          البريد الإلكتروني
                        </th>
                        <th>
                          <i className="fas fa-phone me-2"></i>
                          رقم الهاتف
                        </th>
                        <th>
                          <i className="fas fa-map-marker-alt me-2"></i>
                          المدينة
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
                      {latestClients.map((client, index) => (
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
                          <td className="text-light opacity-75">
                            <i className="fas fa-envelope me-2"></i>
                            {client.email}
                          </td>
                          <td className="text-light opacity-75">
                            <i className="fas fa-phone me-2"></i>
                            {client.phone}
                          </td>
                          <td className="text-light opacity-75">
                            <i className="fas fa-map-marker-alt me-2 text-warning"></i>
                            {client.city}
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
                                variant="outline-success" 
                                size="sm"
                                title="اتصال"
                              >
                                <i className="fas fa-phone"></i>
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>

                {/* Summary Info */}
                <div className="text-center mt-4">
                  <p className="text-light opacity-75">
                    <i className="fas fa-info-circle me-2"></i>
                    إجمالي العملاء الجدد: {latestClients.length} • العملاء النشطين: {latestClients.filter(c => c.status === 'Active').length}
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LatestClients;

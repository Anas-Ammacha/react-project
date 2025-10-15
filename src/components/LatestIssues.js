import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Navbar, Nav, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import arabicTranslations from '../translations/arabic';

const LatestIssues = () => {
  const navigate = useNavigate();
  const t = arabicTranslations;
  
  // Sample latest issues data
  const [latestIssues] = useState([
    {
      id: 'ISS001',
      title: 'قضية نزاع تجاري',
      client: 'أحمد محمد العلي',
      type: 'Corporate Law',
      status: 'Active',
      priority: 'High',
      dateAdded: '2024-03-10',
      court: 'المحكمة التجارية بالرياض'
    },
    {
      id: 'ISS002', 
      title: 'قضية طلاق وحضانة',
      client: 'فاطمة سالم الأحمد',
      type: 'Family Law',
      status: 'Pending',
      priority: 'Medium',
      dateAdded: '2024-03-09',
      court: 'محكمة الأحوال الشخصية'
    },
    {
      id: 'ISS003',
      title: 'قضية دعوى جنائية',
      client: 'محمد عبدالله القحطاني',
      type: 'Criminal Defense',
      status: 'Active',
      priority: 'Urgent',
      dateAdded: '2024-03-08',
      court: 'المحكمة الجزائية العامة'
    },
    {
      id: 'ISS004',
      title: 'قضية عقارية',
      client: 'نورا خالد المطيري',
      type: 'Real Estate',
      status: 'Completed',
      priority: 'Low',
      dateAdded: '2024-03-07',
      court: 'المحكمة العقارية'
    }
  ]);

  const getPriorityBadge = (priority) => {
    const priorityMap = {
      'Urgent': 'bg-danger',
      'High': 'bg-warning', 
      'Medium': 'bg-info',
      'Low': 'bg-secondary'
    };
    return priorityMap[priority] || 'bg-secondary';
  };

  const getPriorityText = (priority) => {
    const priorityTextMap = {
      'Urgent': 'عاجل',
      'High': 'عالي',
      'Medium': 'متوسط',
      'Low': 'منخفض'
    };
    return priorityTextMap[priority] || priority;
  };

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
            <i className="fas fa-briefcase me-3"></i>
            {t.dashboard.latestIssues}
          </h2>
          <p className="lead text-light opacity-75">
            آخر القضايا المضافة إلى النظام
          </p>
        </div>

        {/* Latest Issues Table */}
        <Row className="justify-content-center">
          <Col lg={12}>
            <Card className="glass-card" data-aos="fade-up">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="mb-0">
                    <i className="fas fa-list me-3"></i>
                    قائمة القضايا الحديثة
                  </h4>
                  <Button 
                    className="btn-primary-custom"
                    onClick={() => navigate('/add-client')}
                  >
                    <i className="fas fa-plus me-2"></i>
                    إضافة قضية جديدة
                  </Button>
                </div>

                <div className="table-responsive">
                  <Table className="table-custom">
                    <thead>
                      <tr>
                        <th>
                          <i className="fas fa-hashtag me-2"></i>
                          رقم القضية
                        </th>
                        <th>
                          <i className="fas fa-file-alt me-2"></i>
                          عنوان القضية
                        </th>
                        <th>
                          <i className="fas fa-user me-2"></i>
                          {t.dashboard.client}
                        </th>
                        <th>
                          <i className="fas fa-briefcase me-2"></i>
                          نوع القضية
                        </th>
                        <th>
                          <i className="fas fa-university me-2"></i>
                          المحكمة
                        </th>
                        <th>
                          <i className="fas fa-exclamation-circle me-2"></i>
                          الأولوية
                        </th>
                        <th>
                          <i className="fas fa-info-circle me-2"></i>
                          {t.profile.status}
                        </th>
                        <th>
                          <i className="fas fa-calendar me-2"></i>
                          تاريخ الإضافة
                        </th>
                        <th>
                          <i className="fas fa-cog me-2"></i>
                          {t.profile.actions}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {latestIssues.map((issue, index) => (
                        <tr key={issue.id} data-aos="fade-up" data-aos-delay={index * 100}>
                          <td>
                            <code className="text-primary">{issue.id}</code>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="fas fa-file-alt fa-lg me-3 text-primary opacity-75"></i>
                              <strong>{issue.title}</strong>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="fas fa-user-circle fa-lg me-3 text-success opacity-75"></i>
                              {issue.client}
                            </div>
                          </td>
                          <td>
                            <span className="badge bg-info">
                              {getCaseTypeText(issue.type)}
                            </span>
                          </td>
                          <td className="text-light opacity-75">
                            {issue.court}
                          </td>
                          <td>
                            <span className={`badge ${getPriorityBadge(issue.priority)}`}>
                              {getPriorityText(issue.priority)}
                            </span>
                          </td>
                          <td>
                            <span className={getStatusBadge(issue.status)}>
                              {getStatusText(issue.status)}
                            </span>
                          </td>
                          <td className="text-light opacity-75 date-display">
                            {new Date(issue.dateAdded).toLocaleDateString('ar-SA')}
                          </td>
                          <td>
                            <div className="btn-group" role="group">
                              <Button 
                                variant="outline-light" 
                                size="sm"
                                title="عرض التفاصيل"
                              >
                                <i className="fas fa-eye"></i>
                              </Button>
                              <Button 
                                variant="outline-primary" 
                                size="sm"
                                title="تعديل القضية"
                              >
                                <i className="fas fa-edit"></i>
                              </Button>
                              <Button 
                                variant="outline-danger" 
                                size="sm"
                                title="حذف القضية"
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

                {/* Summary Info */}
                <div className="text-center mt-4">
                  <p className="text-light opacity-75">
                    <i className="fas fa-info-circle me-2"></i>
                    إجمالي القضايا: {latestIssues.length} • القضايا النشطة: {latestIssues.filter(i => i.status === 'Active').length}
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

export default LatestIssues;

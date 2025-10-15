import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Navbar, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import arabicTranslations from '../translations/arabic';

const Calendar = () => {
  const navigate = useNavigate();
  const t = arabicTranslations;
  
  // Current selected date state
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  // Sample court sessions data
  const [courtSessions] = useState([
    {
      id: 'CS001',
      court: 'المحكمة العامة بالرياض',
      baseNumber: 'أس/12345/2024',
      previousSession: '2024-03-01',
      client: 'أحمد محمد العلي',
      opponent: 'شركة النور التجارية',
      postponementReason: 'عدم حضور الخصم',
      nextSession: '2024-03-15'
    },
    {
      id: 'CS002',
      court: 'محكمة الأحوال الشخصية',
      baseNumber: 'أس/67890/2024',
      previousSession: '2024-02-28',
      client: 'فاطمة سالم الأحمد',
      opponent: 'محمد عبدالله القحطاني',
      postponementReason: 'طلب تأجيل من المحامي',
      nextSession: '2024-03-20'
    },
    {
      id: 'CS003',
      court: 'المحكمة التجارية',
      baseNumber: 'أس/11111/2024',
      previousSession: '2024-03-05',
      client: 'نورا خالد المطيري',
      opponent: 'مؤسسة البناء الحديث',
      postponementReason: 'تقديم مستندات إضافية',
      nextSession: '2024-03-25'
    },
    {
      id: 'CS004',
      court: 'المحكمة الجزائية',
      baseNumber: 'أس/22222/2024',
      previousSession: '2024-03-08',
      client: 'عبدالرحمن سعد البقمي',
      opponent: 'النيابة العامة',
      postponementReason: 'استكمال التحقيقات',
      nextSession: '2024-03-30'
    }
  ]);

  // Get selected date in Arabic
  const getSelectedDate = () => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return selectedDate.toLocaleDateString('ar-SA', options);
  };

  // Navigate to previous day
  const goToPreviousDay = () => {
    const previousDay = new Date(selectedDate);
    previousDay.setDate(previousDay.getDate() - 1);
    setSelectedDate(previousDay);
  };

  // Navigate to next day
  const goToNextDay = () => {
    const nextDay = new Date(selectedDate);
    nextDay.setDate(nextDay.getDate() + 1);
    setSelectedDate(nextDay);
  };

  // Reset to today
  const goToToday = () => {
    setSelectedDate(new Date());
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
            <i className="fas fa-calendar-alt me-3"></i>
            {t.dashboard.calendarTitle}
          </h2>
          
          {/* Date Navigation */}
          <div className="d-flex justify-content-center align-items-center mb-4">
            <Button 
              variant="outline-light" 
              size="sm"
              onClick={goToPreviousDay}
              className="me-3"
              title="اليوم السابق"
            >
              <i className="fas fa-chevron-right"></i>
            </Button>
            
            <div className="lead text-light text-center mx-4">
              <i className="fas fa-clock me-2"></i>
              <strong>{getSelectedDate()}</strong>
            </div>
            
            <Button 
              variant="outline-light" 
              size="sm"
              onClick={goToNextDay}
              className="ms-3"
              title="اليوم التالي"
            >
              <i className="fas fa-chevron-left"></i>
            </Button>
          </div>
          
          {/* Today Button */}
          <div className="text-center mb-3">
            <Button 
              variant="outline-primary" 
              size="sm"
              onClick={goToToday}
              className="pulse-effect"
            >
              <i className="fas fa-calendar-day me-2"></i>
              {t.dashboard.today}
            </Button>
          </div>
        </div>

        {/* Court Sessions Table */}
        <Row className="justify-content-center">
          <Col lg={12}>
            <Card className="glass-card" data-aos="fade-up">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="mb-0">
                    <i className="fas fa-gavel me-3"></i>
                    جدول الجلسات
                  </h4>
                  <Button 
                    className="btn-primary-custom"
                    onClick={() => navigate('/add-session')}
                  >
                    <i className="fas fa-plus me-2"></i>
                    إضافة جلسة جديدة
                  </Button>
                </div>

                <div className="table-responsive">
                  <Table className="table-custom">
                    <thead>
                      <tr>
                        <th>
                          <i className="fas fa-university me-2"></i>
                          {t.dashboard.court}
                        </th>
                        <th>
                          <i className="fas fa-hashtag me-2"></i>
                          {t.dashboard.baseNumber}
                        </th>
                        <th>
                          <i className="fas fa-calendar-minus me-2"></i>
                          {t.dashboard.previousSession}
                        </th>
                        <th>
                          <i className="fas fa-user-tie me-2"></i>
                          {t.dashboard.client}
                        </th>
                        <th>
                          <i className="fas fa-user-times me-2"></i>
                          {t.dashboard.opponent}
                        </th>
                        <th>
                          <i className="fas fa-exclamation-triangle me-2"></i>
                          {t.dashboard.postponementReason}
                        </th>
                        <th>
                          <i className="fas fa-calendar-plus me-2"></i>
                          {t.dashboard.nextSession}
                        </th>
                        <th>
                          <i className="fas fa-cog me-2"></i>
                          {t.profile.actions}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {courtSessions.map((session, index) => (
                        <tr key={session.id} data-aos="fade-up" data-aos-delay={index * 100}>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="fas fa-university fa-lg me-3 text-primary opacity-75"></i>
                              <strong>{session.court}</strong>
                            </div>
                          </td>
                          <td>
                            <code className="text-primary">{session.baseNumber}</code>
                          </td>
                          <td className="text-light opacity-75 date-display">
                            {new Date(session.previousSession).toLocaleDateString('ar-SA')}
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="fas fa-user-circle fa-lg me-3 text-success opacity-75"></i>
                              {session.client}
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="fas fa-user-circle fa-lg me-3 text-warning opacity-75"></i>
                              {session.opponent}
                            </div>
                          </td>
                          <td>
                            <span className="badge bg-warning text-dark">
                              {session.postponementReason}
                            </span>
                          </td>
                          <td className="text-light opacity-75 date-display">
                            <strong className="text-primary">
                              {new Date(session.nextSession).toLocaleDateString('ar-SA')}
                            </strong>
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
                                title="تعديل الجلسة"
                              >
                                <i className="fas fa-edit"></i>
                              </Button>
                              <Button 
                                variant="outline-danger" 
                                size="sm"
                                title="حذف الجلسة"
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
                    إجمالي الجلسات: {courtSessions.length} • الجلسات القادمة: {courtSessions.filter(s => new Date(s.nextSession) > new Date()).length}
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

export default Calendar;

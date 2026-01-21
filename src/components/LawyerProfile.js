import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Navbar, Nav, Modal } from 'react-bootstrap';
import { FaBalanceScale, FaUserTie, FaBuilding, FaBriefcase, FaCalendarAlt, FaEye, FaEdit, FaPlus, FaSignOutAlt, FaEnvelope, FaPhone, FaUsers, FaTachometerAlt, FaCheckCircle, FaFileContract, FaRobot, FaGavel } from 'react-icons/fa';
import { useNavigate, useLocation } from 'react-router-dom';

const LawyerProfile = ({ onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showClientModal, setShowClientModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [recentCases, setRecentCases] = useState([]);
  const [recentFiles, setRecentFiles] = useState([]);
  const [todaySessions, setTodaySessions] = useState([]);
  const [clients, setClients] = useState([]);
  const [loadingDashboard, setLoadingDashboard] = useState(true);
  const [loadingClients, setLoadingClients] = useState(true);
  
  // API URLs - Dashboard and main data endpoints
  const API_BASE_URL = 'https://localhost:7021';

  const [lawyerInfo, setLawyerInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    city: ''
  });

  useEffect(() => {
    // Load user info from localStorage
    const userInfo = localStorage.getItem('userInfo');
    const userEmail = localStorage.getItem('userEmail');
    
    if (userInfo) {
      const parsed = JSON.parse(userInfo);
      setLawyerInfo({
        firstName: parsed.firstName || '',
        lastName: parsed.lastName || '',
        email: parsed.email || userEmail || '',
        phoneNumber: parsed.phoneNumber || '',
        city: parsed.city || ''
      });
    } else if (userEmail) {
      setLawyerInfo(prev => ({
        ...prev,
        email: userEmail
      }));
    }
  }, []);

  // Fetch clients from API
  const fetchClients = async () => {
    try {
      setLoadingClients(true);
      const token = localStorage.getItem('token');
      
      if (!token) {
        navigate('/login');
        return;
      }
      
      const response = await fetch(`${API_BASE_URL}/api/Clients?PageSize=100`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.status === 401) {
        // Token expired - clear and redirect to login
        localStorage.removeItem('token');
        localStorage.removeItem('userInfo');
        localStorage.removeItem('userEmail');
        navigate('/login');
        return;
      }
      
      if (response.ok) {
        const data = await response.json();
        setClients(data);
      } else {
        console.error('Failed to fetch clients:', response.status);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
    } finally {
      setLoadingClients(false);
    }
  };

  const handleAddClient = () => {
    navigate('/add-client');
  };

  const handleAddCase = () => {
    navigate('/add-case', { state: { refresh: Date.now() } });
  };

  const handleLogout = () => {
    setShowLogoutModal(false);
    onLogout();
  };

  const handleViewClient = (client) => {
    setSelectedClient(client);
    setIsEditMode(false);
    setShowClientModal(true);
  };

  const handleEditClient = (client) => {
    setSelectedClient(client);
    setIsEditMode(true);
    setShowClientModal(true);
  };

  const handleCloseClientModal = () => {
    setShowClientModal(false);
    setSelectedClient(null);
    setIsEditMode(false);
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
    const statusTexts = { 'Active': 'نشط', 'Pending': 'قيد الانتظار', 'Completed': 'مكتمل' };
    return statusTexts[status] || status;
  };

  const getCaseTypeText = (type) => {
    const caseTypeTexts = { 'Corporate Law': 'قانون الشركات', 'Family Law': 'قانون الأسرة', 'Criminal Defense': 'الدفاع الجنائي', 'Real Estate': 'العقارات', 'Personal Injury': 'الإصابات الشخصية', 'Employment Law': 'قانون العمل', 'Immigration': 'الهجرة', 'Bankruptcy': 'الإفلاس', 'Intellectual Property': 'الملكية الفكرية', 'Tax Law': 'قانون الضرائب' };
    return caseTypeTexts[type] || type;
  };

  const getTypeIcon = (type) => {
    const iconMap = {
      'Corporate Law': 'fa-building',
      'Family Law': 'fa-home',
      'Criminal Defense': 'fa-gavel',
      'Real Estate': 'fa-key',
      'Personal Injury': 'fa-user-injured'
    };
    return iconMap[type] || 'fa-briefcase';
  };

  useEffect(() => {
    if (window.AOS) {
      window.AOS.refresh();
    }
    fetchDashboardData();
    fetchClients();
  }, [location.key, location.state]);

  const fetchDashboardData = async () => {
    try {
      setLoadingDashboard(true);
      const token = localStorage.getItem('token');
      const headers = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      };

      // Fetch recent cases from Cases API
      try {
        const casesResponse = await fetch(`${API_BASE_URL}/api/Cases?PageSize=5&SortBy=CreatedDate&isAscending=false`, { 
          method: 'GET',
          headers
        });
        
        if (casesResponse.ok) {
          const casesData = await casesResponse.json();
          setRecentCases(casesData);
        }
      } catch (err) {
        console.error('Error fetching cases:', err);
      }

      // Fetch today's sessions from CourtSessions API
      try {
        const today = new Date().toISOString().split('T')[0];
        const sessionsResponse = await fetch(`${API_BASE_URL}/api/CourtSessios?PageSize=10`, { 
          method: 'GET',
          headers
        });
        
        if (sessionsResponse.ok) {
          const sessionsData = await sessionsResponse.json();
          // Filter for today's sessions
          const todaysSessions = sessionsData.filter(session => {
            const sessionDate = new Date(session.sessionDate).toISOString().split('T')[0];
            return sessionDate === today;
          });
          setTodaySessions(todaysSessions);
        }
      } catch (err) {
        console.error('Error fetching sessions:', err);
      }

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoadingDashboard(false);
    }
  };

  const activeClients = clients.length; // Total clients count
  const totalRecentCases = recentCases.length;
  const totalRecentFiles = recentFiles.length;
  const totalTodaySessions = todaySessions.length;

  return (
    <div className="rtl-arabic arabic-text lawyer-profile-container">
      <style>{`
        .lawyer-profile-container {
          background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
          min-height: 100vh;
          padding: 80px 20px 20px;
        }
        .navbar-custom {
          position: fixed;
          top: 0;
          right: 0;
          left: 0;
          z-index: 1030;
          background: linear-gradient(90deg, #1a2980 0%, #26d0ce 100%) !important;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .main-content {
          margin-top: 20px;
        }
        .main-content {
          display: grid;
          grid-template-columns: 300px 1fr 250px;
          gap: 20px;
          margin-top: 20px;
        }
        .cases-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-top: 20px;
        }
        .navbar-custom {
          background: linear-gradient(90deg, #1a2980 0%, #26d0ce 100%);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 15px;
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .glass-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1);
        }
        .client-card {
          transition: all 0.3s ease;
          border: none;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
        }
        .client-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }
        .status-badge {
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
        }
        .status-active {
          background-color: #28a745;
          color: white;
        }
        .status-pending {
          background-color: #ffc107;
          color: white;
        }
        .status-completed {
          background-color: #6c757d;
          color: white;
        }
        .profile-avatar {
          width: 120px;
          height: 120px;
          margin: 0 auto 20px;
          border-radius: 50%;
          background: linear-gradient(45deg, #1a2980, #26d0ce);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 3rem;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        .stat-card {
          background: white;
          border-radius: 12px;
          padding: 15px;
          text-align: center;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }
        .stat-number {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 5px;
          background: linear-gradient(45deg, #1a2980, #26d0ce);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .trust-badge {
          background: linear-gradient(45deg, #1a2980, #26d0ce);
          color: white;
          padding: 8px 15px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          margin: 5px;
        }
        .dropdown-item-with-submenu {
          position: relative;
        }
        .dropdown-item-toggle {
          width: 100%;
          text-align: right;
          padding: 0.5rem 1rem;
          color: #212529;
          text-decoration: none;
          display: flex;
          align-items: center;
        }
        .dropdown-item-toggle:hover {
          background-color: #f8f9fa;
          color: #16181b;
        }
        .dropdown-item-toggle::after {
          left: 1rem;
          position: absolute;
        }
        .contract-dropdown-container {
          position: relative;
        }
        .contract-dropdown-menu {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border: 1px solid #dee2e6;
          border-radius: 0.375rem;
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
          z-index: 1000;
          margin-top: 0.25rem;
        }
        .contract-dropdown-item {
          position: relative;
          padding: 0.5rem 1rem;
          cursor: pointer;
          border-bottom: 1px solid #f8f9fa;
        }
        .contract-dropdown-item:hover {
          background-color: #f8f9fa;
        }
        .contract-dropdown-item:last-child {
          border-bottom: none;
        }
        .contract-submenu {
          position: absolute;
          top: 0;
          left: 100%;
          background: white;
          border: 1px solid #dee2e6;
          border-radius: 0.375rem;
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
          z-index: 1001;
          min-width: 150px;
        }
        .contract-submenu-item {
          padding: 0.5rem 1rem;
          cursor: pointer;
          border-bottom: 1px solid #f8f9fa;
        }
        .contract-submenu-item:hover {
          background-color: #f8f9fa;
        }
        .contract-submenu-item:last-child {
          border-bottom: none;
        }
      `}</style>
      <Navbar className="navbar-custom" expand="lg">
        <Container>
          <Navbar.Brand className="navbar-brand-custom d-flex align-items-center">
            <FaBalanceScale className="me-2 fs-3" />
            <span className="fw-bold">موازين</span>
            <span className="trust-badge ms-3">
              <FaCheckCircle className="me-1" /> محامي معتمد
            </span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Nav.Link className="text-light me-3 d-flex align-items-center">
                <FaUserTie className="me-2" />
                <span className="d-none d-md-inline">{lawyerInfo.firstName} {lawyerInfo.lastName}</span>
              </Nav.Link>
              <Button 
                variant="outline-light" 
                size="sm"
                className="d-flex align-items-center"
                onClick={() => setShowLogoutModal(true)}
              >
                <FaSignOutAlt className="me-1" />
                <span className="d-none d-md-inline">تسجيل الخروج</span>
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="py-3">
        <div className="main-content">
          <div className="lawyer-profile">
            <Card className="glass-card h-100 border-0" data-aos="fade-right">
              <Card.Body className="p-3">
                <div className="mb-4">
                  <div className="profile-avatar">
                    <FaUserTie className="fs-1" />
                  </div>
                  <h3 className="mb-2 fw-bold">{lawyerInfo.firstName} {lawyerInfo.lastName}</h3>
                  <p className="text-muted mb-3">{lawyerInfo.city}</p>
                  <Badge className="status-active mb-3">
                    <FaCheckCircle className="me-1" />
                    محامي مرخص
                  </Badge>
                </div>

                <div className="lawyer-details text-start">
                  <div className="mb-3">
                    <div className="d-flex align-items-center mb-2">
                      <div className="icon-circle bg-primary bg-opacity-10 text-primary p-2 rounded-circle me-3">
                        <FaEnvelope />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="text-muted small">البريد الإلكتروني</div>
                        <div 
                          className="fw-medium" 
                          style={{ 
                            wordBreak: 'break-word', 
                            overflowWrap: 'break-word',
                            maxWidth: '100%'
                          }}
                        >
                          {lawyerInfo.email}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="d-flex align-items-center mb-2">
                      <div className="icon-circle bg-primary bg-opacity-10 text-primary p-2 rounded-circle me-3">
                        <FaPhone />
                      </div>
                      <div>
                        <div className="text-muted small">رقم الجوال</div>
                        <div className="fw-medium">{lawyerInfo.phoneNumber}</div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="d-flex align-items-center">
                      <div className="icon-circle bg-primary bg-opacity-10 text-primary p-2 rounded-circle me-3">
                        <FaBuilding />
                      </div>
                      <div>
                        <div className="text-muted small">المدينة</div>
                        <div className="fw-medium">{lawyerInfo.city}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </div>

          <div className="cases-container">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h3 className="mb-1 fw-bold">
                  <FaBriefcase className="text-primary me-2" />
                  القضايا الحالية
                </h3>
                <p className="text-muted mb-0">
                  عرض وتتبع القضايا الحالية
                </p>
              </div>
              <div className="d-flex gap-2">
                <Button 
                  variant="primary"
                  className="d-flex align-items-center"
                  onClick={handleAddClient}
                  title="اضافة عميل "
                >
                  <FaPlus className="me-2" />
                  اضافة عميل 
                </Button>
                <Button 
                  variant="success"
                  className="d-flex align-items-center"
                  onClick={handleAddCase}
                  title="اضافة قضية "
                >
                  <FaBriefcase className="me-2" />
                  اضافة قضية
                </Button>
              </div>
            </div>

            <div className="cases-grid">
              {loadingDashboard ? (
                <div className="col-span-2 text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">جاري التحميل...</span>
                  </div>
                  <p className="mt-3 text-muted">جاري تحميل القضايا...</p>
                </div>
              ) : recentCases.length > 0 ? (
                recentCases.map((caseItem, index) => (
                  <Card key={caseItem.caseId || index} className="h-100 client-card border-0">
                    <Card.Body className="p-3">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h6 className="mb-1 text-muted small">{caseItem.caseNumber}</h6>
                          <h5 className="mb-2 fw-bold">{caseItem.title}</h5>
                        </div>
                        <span className={getStatusBadge(caseItem.status)}>
                          {getStatusText(caseItem.status)}
                        </span>
                      </div>

                      <div className="mb-3">
                        <div className="d-flex align-items-center mb-2">
                          <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-2">
                            <i className="fas fa-user text-primary"></i>
                          </div>
                          <span className="fw-medium">{`${caseItem.clientName} ${caseItem.clientLastName}`}</span>
                        </div>
                        {caseItem.opponentName && (
                          <div className="d-flex align-items-center mb-2 text-muted">
                            <small>الخصم: {caseItem.opponentName}</small>
                          </div>
                        )}
                        <div className="d-flex align-items-center text-muted">
                          <FaCalendarAlt className="me-2" size={14} />
                          <small>تاريخ الإضافة: {new Date(caseItem.createdDate).toLocaleDateString('ar-SA')}</small>
                        </div>
                      </div>

                      <div className="d-flex justify-content-between pt-3 border-top">
                        <Button 
                          variant="outline-primary" 
                          size="sm" 
                          className="d-flex align-items-center"
                          onClick={() => navigate('/latest-issues')}
                        >
                          <FaEye className="me-1" /> عرض
                        </Button>
                        <Button 
                          variant="outline-secondary" 
                          size="sm" 
                          className="d-flex align-items-center"
                          onClick={() => navigate('/latest-issues')}
                        >
                          <FaEdit className="me-1" /> تعديل
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                ))
              ) : (
                <div className="col-span-2 text-center py-5">
                  <i className="fas fa-folder-open fa-3x text-muted mb-3"></i>
                  <p className="text-muted">لا توجد قضايا حديثة</p>
                </div>
              )}
            </div>
          </div>

          <div className="control-panel">
            <Card className="glass-card h-100 border-0" data-aos="fade-left">
              <Card.Body className="p-3">
                <h4 className="mb-4 text-center">
                  <FaTachometerAlt className="me-2 text-primary" />
                  لوحة التحكم
                </h4>

                <div className="d-grid gap-3">
                  <Button 
                    variant="outline-primary"
                    className="d-flex align-items-center justify-content-center py-3"
                    onClick={() => navigate('/template-generator')}
                  >
                    <FaFileContract className="me-2" />
                    <span>مولد العقود</span>
                  </Button>

                  <Button 
                    variant="outline-primary"
                    className="d-flex align-items-center justify-content-center py-3"
                    onClick={() => navigate('/calendar')}
                  >
                    <FaCalendarAlt className="me-2" />
                    <span>المواعيد</span>
                  </Button>

                  <Button 
                    variant="outline-primary"
                    className="d-flex align-items-center justify-content-center py-3"
                    onClick={() => navigate('/latest-issues')}
                  >
                    <FaBriefcase className="me-2" />
                    <span> القضايا</span>
                  </Button>

                  <Button 
                    variant="outline-primary"
                    className="d-flex align-items-center justify-content-center py-3"
                    onClick={() => navigate('/latest-clients', { state: { refresh: Date.now() } })}
                  >
                    <FaUsers className="me-2" />
                    <span> العملاء</span>
                  </Button>

                  <Button 
                    variant="outline-success"
                    className="d-flex align-items-center justify-content-center py-3"
                    onClick={() => navigate('/chatbot')}
                  >
                    <FaRobot className="me-2" />
                    <span>ChatBot</span>
                  </Button>

                  <Button 
                    variant="outline-warning"
                    className="d-flex align-items-center justify-content-center py-3"
                    onClick={() => navigate('/inheritance-system')}
                  >
                    <FaGavel className="me-2" />
                    <span>Expert</span>
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </div>
        </div>
      </Container>

      <Modal 
        show={showLogoutModal} 
        onHide={() => setShowLogoutModal(false)}
        className="text-dark"
      >
        <Modal.Header closeButton className="bg-dark text-light">
          <Modal.Title>
            <i className="fas fa-sign-out-alt me-2"></i>
            تأكيد تسجيل الخروج
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark text-light">
          هل أنت متأكد من أنك تريد تسجيل الخروج من حسابك؟
        </Modal.Body>
        <Modal.Footer className="bg-dark">
          <Button variant="secondary" onClick={() => setShowLogoutModal(false)}>
            إلغاء
          </Button>
          <Button variant="primary" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt me-2"></i>
            تسجيل الخروج
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal 
        show={showClientModal} 
        onHide={handleCloseClientModal}
        size="lg"
        className="rtl-arabic arabic-text"
        centered
      >
        <Modal.Header closeButton style={{ background: 'linear-gradient(135deg, #1a2980, #26d0ce)', color: 'white' }}>
          <Modal.Title>
            {isEditMode ? (
              <>
                <FaEdit className="me-2" />
                تعديل معلومات العميل
              </>
            ) : (
              <>
                <FaEye className="me-2" />
                عرض معلومات العميل
              </>
            )}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ background: 'rgba(26, 41, 128, 0.05)' }}>
          {selectedClient && (
            <div className="client-details">
              <Card className="mb-3 border-0 shadow-sm">
                <Card.Body>
                  <Row className="mb-3">
                    <Col md={6}>
                      <div className="mb-3">
                        <label className="fw-bold text-muted small d-block mb-2">
                          <FaUserTie className="me-2" />
                          رقم العميل
                        </label>
                        <div className="p-2 bg-light rounded">{selectedClient.id}</div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-3">
                        <label className="fw-bold text-muted small d-block mb-2">
                          <FaUserTie className="me-2" />
                          الحالة
                        </label>
                        <div>
                          <span className={getStatusBadge(selectedClient.status)}>
                            {getStatusText(selectedClient.status)}
                          </span>
                        </div>
                      </div>
                    </Col>
                  </Row>

                  <Row className="mb-3">
                    <Col md={12}>
                      <div className="mb-3">
                        <label className="fw-bold text-muted small d-block mb-2">
                          <FaUserTie className="me-2" />
                          اسم العميل
                        </label>
                        {isEditMode ? (
                          <input 
                            type="text" 
                            className="form-control" 
                            defaultValue={selectedClient.name}
                          />
                        ) : (
                          <div className="p-2 bg-light rounded fw-bold">{selectedClient.name}</div>
                        )}
                      </div>
                    </Col>
                  </Row>

                  <Row className="mb-3">
                    <Col md={6}>
                      <div className="mb-3">
                        <label className="fw-bold text-muted small d-block mb-2">
                          <FaBriefcase className="me-2" />
                          نوع القضية
                        </label>
                        {isEditMode ? (
                          <select className="form-select" defaultValue={selectedClient.type}>
                            <option value="Corporate Law">قانون الشركات</option>
                            <option value="Family Law">قانون الأسرة</option>
                            <option value="Criminal Defense">الدفاع الجنائي</option>
                            <option value="Real Estate">العقارات</option>
                            <option value="Personal Injury">إصابة شخصية</option>
                          </select>
                        ) : (
                          <div className="p-2 bg-light rounded">
                            <i className={`fas ${getTypeIcon(selectedClient.type)} me-2 text-primary`}></i>
                            {getCaseTypeText(selectedClient.type)}
                          </div>
                        )}
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-3">
                        <label className="fw-bold text-muted small d-block mb-2">
                          <FaCalendarAlt className="me-2" />
                          تاريخ الإضافة
                        </label>
                        <div className="p-2 bg-light rounded">{selectedClient.dateAdded}</div>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseClientModal}>
            إغلاق
          </Button>
          {isEditMode && (
            <Button 
              variant="primary" 
              style={{
                background: 'linear-gradient(135deg, #1a2980, #26d0ce)',
                border: 'none'
              }}
            >
              <FaCheckCircle className="me-2" />
              حفظ التغييرات
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default LawyerProfile;
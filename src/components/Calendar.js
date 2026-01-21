import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Navbar, Nav, Modal, Form } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaBalanceScale, FaCalendarAlt, FaChevronRight, FaChevronLeft, FaCalendarDay, FaGavel, FaPlus, FaUniversity, FaHashtag, FaUserTie, FaExclamationTriangle, FaCalendarPlus, FaCog, FaUserCircle, FaEye, FaEdit, FaTrash, FaArrowLeft } from 'react-icons/fa';

const Calendar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [courtSessions, setCourtSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editFormData, setEditFormData] = useState({});

  const getSelectedDate = () => {
    const options = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    return selectedDate.toLocaleDateString('ar-SA', options);
  };

  const isToday = () => {
    const today = new Date();
    return (
      selectedDate.getDate() === today.getDate() &&
      selectedDate.getMonth() === today.getMonth() &&
      selectedDate.getFullYear() === today.getFullYear()
    );
  };

  const handleDateChange = (days) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  const handleBackToProfile = () => {
    navigate('/profile');
  };

  useEffect(() => {
    if (window.AOS) {
      window.AOS.refresh();
    }
    fetchSessions();
  }, [location.key]);

  const fetchSessions = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('https://localhost:7021/api/CourtSessios?PageSize=1000', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setCourtSessions(data);
      }
    } catch (error) {
      console.error('Error fetching sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSessionsForSelectedDate = () => {
    return courtSessions.filter(session => {
      const sessionDate = new Date(session.sessionDate);
      return (
        sessionDate.getDate() === selectedDate.getDate() &&
        sessionDate.getMonth() === selectedDate.getMonth() &&
        sessionDate.getFullYear() === selectedDate.getFullYear()
      );
    });
  };

  const handleViewSession = (session) => {
    setSelectedSession(session);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedSession(null);
  };

  const handleEditSession = (session) => {
    setEditFormData({
      ...session,
      sessionDate: session.sessionDate ? new Date(session.sessionDate).toISOString().slice(0, 16) : '',
      postponedToDate: session.postponedToDate ? new Date(session.postponedToDate).toISOString().slice(0, 16) : ''
    });
    setShowEditModal(true);
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditFormData({});
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveEdit = async () => {
    try {
      const token = localStorage.getItem('token');
      const payload = {
        caseReference: editFormData.caseReference,
        sessionTitle: editFormData.sessionTitle,
        sessionDate: new Date(editFormData.sessionDate).toISOString(),
        courtName: editFormData.courtName || null,
        courtroom: editFormData.courtroom ? parseInt(editFormData.courtroom) : null,
        sessionResult: editFormData.sessionResult || null,
        judgeComments: editFormData.judgeComments || null,
        lawyerNotes: editFormData.lawyerNotes || null,
        postponedToDate: editFormData.postponedToDate ? new Date(editFormData.postponedToDate).toISOString() : null,
        postponementReason: editFormData.postponementReason || null
      };

      const response = await fetch(`https://localhost:7021/api/CourtSessios/${editFormData.courtSessionId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        alert('تم حفظ التغييرات بنجاح');
        handleCloseEditModal();
        fetchSessions(); // Refresh sessions
      } else {
        throw new Error('فشل في حفظ التغييرات');
      }
    } catch (error) {
      alert(error.message || 'حدث خطأ أثناء حفظ التغييرات');
    }
  };

  const handleDeleteSession = async (session) => {
    if (window.confirm(`هل أنت متأكد من حذف الجلسة ${session.sessionTitle}؟`)) {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`https://localhost:7021/api/CourtSessios/${session.courtSessionId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          alert('تم حذف الجلسة بنجاح');
          fetchSessions(); // Refresh sessions
        } else {
          throw new Error('فشل في حذف الجلسة');
        }
      } catch (error) {
        alert(error.message || 'حدث خطأ أثناء حذف الجلسة');
      }
    }
  };

  return (
    <div className="rtl-arabic arabic-text calendar-page">
      <Navbar expand="lg" fixed="top" className="navbar-custom">
        <Container>
          <Navbar.Brand className="navbar-brand-custom">
            <FaBalanceScale className="me-2" />
            موازين
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Button 
                variant="outline-light" 
                size="sm"
                onClick={handleBackToProfile}
                className="d-flex align-items-center"
              >
                <FaArrowLeft className="me-2" />
                العودة للملف الشخصي
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="py-4 mt-5">
        <div className="text-center mb-5 mt-5 pt-4" data-aos="fade-down">
          <h2 className="brand-title mb-4">
            <FaCalendarAlt className="me-3" />
            تقويم الجلسات
          </h2>

          <div className="d-flex justify-content-center align-items-center mb-4 flex-wrap gap-3">
            <div 
              className="date-navigation d-flex align-items-center glass-card" 
              style={{
                padding: '0.75rem 1.5rem',
                borderRadius: '50px',
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
              }}
            >
              <Button 
                variant="light" 
                size="sm"
                onClick={() => handleDateChange(-1)}
                title="اليوم السابق"
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: '50px',
                  transition: 'all 0.3s ease',
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  color: 'white',
                  fontWeight: 'bold'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.3)';
                  e.target.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.transform = 'scale(1)';
                }}
              >
                <FaChevronRight style={{ fontSize: '1.2em' }} />
              </Button>

              <div 
                className="lead text-light text-center mx-4" 
                style={{ 
                  minWidth: '280px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
                }}
              >
                <FaCalendarAlt className="me-2" style={{ fontSize: '1.3em' }} />
                <strong>{getSelectedDate()}</strong>
              </div>

              <Button 
                variant="light" 
                size="sm"
                onClick={() => handleDateChange(1)}
                title="اليوم التالي"
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: '50px',
                  transition: 'all 0.3s ease',
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  color: 'white',
                  fontWeight: 'bold'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.3)';
                  e.target.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.transform = 'scale(1)';
                }}
              >
                <FaChevronLeft style={{ fontSize: '1.2em' }} />
              </Button>
            </div>

            <div className="d-flex align-items-center gap-2">
              <Button 
                variant="light" 
                size="sm"
                onClick={() => setSelectedDate(new Date())}
                className="btn-primary-custom"
                style={{
                  background: 'linear-gradient(135deg, #1a2980, #26d0ce)',
                  border: 'none',
                  color: 'white',
                  fontWeight: 600,
                  padding: '0.65rem 1.5rem',
                  borderRadius: '50px',
                  boxShadow: '0 4px 15px rgba(26, 208, 206, 0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(26, 208, 206, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(26, 208, 206, 0.3)';
                }}
              >
                <FaCalendarDay className="me-2" />
                اليوم
              </Button>

              <div 
                className="date-picker-wrapper"
                style={{
                  position: 'relative',
                  background: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '50px',
                  padding: '0.65rem 1.25rem',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <FaCalendarAlt 
                  style={{ 
                    position: 'absolute',
                    right: '15px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'white',
                    pointerEvents: 'none',
                    fontSize: '1.1em'
                  }} 
                />
                <input
                  type="date"
                  value={selectedDate.toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(new Date(e.target.value))}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    fontWeight: 600,
                    color: 'white',
                    cursor: 'pointer',
                    width: '160px',
                    fontSize: '0.95rem',
                    outline: 'none',
                    paddingRight: '30px'
                  }}
                  title="اختر تاريخ محدد"
                />
              </div>
            </div>
          </div>
        </div>

        <Row className="justify-content-center">
          <Col lg={12}>
            <Card className="glass-card" data-aos="fade-up">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="mb-0" style={{ color: 'var(--primary-blue)' }}>
                    <FaGavel className="me-3" />
                    جدول الجلسات
                  </h4>
                  <Button 
                    className="btn-primary-custom"
                    onClick={() => navigate('/add-session')}
                    style={{
                      background: 'linear-gradient(45deg, #1a2980, #26d0ce)',
                      border: 'none',
                      padding: '0.5rem 1.5rem',
                      fontWeight: 600
                    }}
                  >
                    <FaPlus className="me-2" />
                    إضافة جلسة جديدة
                  </Button>
                </div>

                <div className="table-responsive">
                  <Table className="table-custom">
                    <thead>
                      <tr>
                        <th>
                          <FaHashtag className="me-2" />
                          رقم القضية
                        </th>
                        <th>
                          <FaUniversity className="me-2" />
                          عنوان الجلسة
                        </th>
                        <th>
                          <FaCalendarAlt className="me-2" />
                          تاريخ الجلسة
                        </th>
                        <th>
                          <FaUniversity className="me-2" />
                          المحكمة
                        </th>
                        <th>
                          <FaHashtag className="me-2" />
                          القاعة
                        </th>
                        <th>
                          <FaExclamationTriangle className="me-2" />
                          النتيجة
                        </th>
                        <th>
                          <FaCalendarPlus className="me-2" />
                          التأجيل
                        </th>
                        <th>
                          <FaCog className="me-2" />
                          الإجراءات
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr>
                          <td colSpan="8" className="text-center py-5">
                            <div style={{ color: 'var(--text-muted)', fontSize: '1.1em' }}>
                              <i className="fas fa-spinner fa-spin" style={{ fontSize: '2em', marginBottom: '1rem' }}></i>
                              <p className="mb-0">جاري تحميل الجلسات...</p>
                            </div>
                          </td>
                        </tr>
                      ) : getSessionsForSelectedDate().length > 0 ? (
                        getSessionsForSelectedDate().map((session, index) => (
                          <tr key={session.courtSessionId} data-aos="fade-up" data-aos-delay={index * 100}>
                            <td>
                              <span style={{
                                background: 'rgba(26, 41, 128, 0.1)',
                                color: 'var(--primary-blue)',
                                padding: '0.25rem 0.5rem',
                                borderRadius: '4px',
                                fontFamily: 'monospace',
                                fontSize: '0.9em'
                              }}>
                                {session.caseReference}
                              </span>
                            </td>
                            <td>
                              <div className="d-flex align-items-center">
                                <strong style={{ color: 'var(--text-dark)' }}>{session.sessionTitle}</strong>
                              </div>
                            </td>
                            <td className="date-display" style={{ color: 'var(--text-gray)' }}>
                              {new Date(session.sessionDate).toLocaleString('ar-SA')}
                            </td>
                            <td>
                              <div className="d-flex align-items-center">
                                <FaUniversity className="fa-lg me-3" style={{ color: 'var(--primary-blue)', opacity: 0.8 }} />
                                <span style={{ fontWeight: 500, color: 'var(--text-dark)' }}>{session.courtName || '-'}</span>
                              </div>
                            </td>
                            <td className="text-center">
                              {session.courtroom || '-'}
                            </td>
                            <td>
                              <span style={{
                                background: session.sessionResult ? 'rgba(40, 167, 69, 0.2)' : 'rgba(108, 117, 125, 0.2)',
                                color: session.sessionResult ? 'var(--success-green)' : 'var(--text-muted)',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '50px',
                                fontSize: '0.85em',
                                fontWeight: 500
                              }}>
                                {session.sessionResult || 'قيد الانتظار'}
                              </span>
                            </td>
                            <td>
                              {session.postponedToDate ? (
                                <div>
                                  <div className="date-display">
                                    <strong style={{ color: 'var(--primary-blue)' }}>
                                      {new Date(session.postponedToDate).toLocaleDateString('ar-SA')}
                                    </strong>
                                  </div>
                                  {session.postponementReason && (
                                    <small style={{ color: 'var(--text-muted)' }}>
                                      {session.postponementReason}
                                    </small>
                                  )}
                                </div>
                              ) : (
                                <span style={{ color: 'var(--text-muted)' }}>-</span>
                              )}
                            </td>
                            <td>
                              <div className="btn-group" role="group">
                                <Button 
                                  variant="outline-primary" 
                                  size="sm"
                                  title="عرض التفاصيل"
                                  onClick={() => handleViewSession(session)}
                                  style={{
                                    borderColor: 'var(--primary-blue)',
                                    color: 'var(--primary-blue)'
                                  }}
                                >
                                  <FaEye />
                                </Button>
                                <Button 
                                  variant="outline-primary" 
                                  size="sm"
                                  title="تعديل الجلسة"
                                  onClick={() => handleEditSession(session)}
                                  style={{
                                    borderColor: 'var(--primary-blue)',
                                    color: 'var(--primary-blue)'
                                  }}
                                >
                                  <FaEdit />
                                </Button>
                                <Button 
                                  variant="outline-danger" 
                                  size="sm"
                                  title="حذف الجلسة"
                                  onClick={() => handleDeleteSession(session)}
                                >
                                  <FaTrash />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="8" className="text-center py-5">
                            <div style={{ color: 'var(--text-muted)', fontSize: '1.1em' }}>
                              <FaCalendarAlt style={{ fontSize: '3em', opacity: 0.3, marginBottom: '1rem' }} />
                              <p className="mb-0">لا توجد جلسات محددة لهذا اليوم</p>
                              <small style={{ opacity: 0.7 }}>يمكنك إضافة جلسة جديدة باستخدام الزر أعلاه</small>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </div>

                {!loading && (
                  <div className="text-center mt-4 pt-3 border-top">
                    <p className="text-muted mb-0">
                      <i className="fas fa-info-circle me-2"></i>
                      إجمالي الجلسات: {courtSessions.length} • جلسات اليوم المحدد: {getSessionsForSelectedDate().length}
                    </p>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Modal 
        show={showModal} 
        onHide={handleCloseModal} 
        size="lg"
        centered
        className="rtl-arabic arabic-text"
      >
        <Modal.Header closeButton style={{ background: 'linear-gradient(135deg, #1a2980, #26d0ce)', color: 'white' }}>
          <Modal.Title>
            <FaGavel className="me-2" />
            تفاصيل الجلسة
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ background: 'var(--bg-dark)', color: 'var(--text-light)' }}>
          {selectedSession && (
            <div>
              <Row className="mb-3">
                <Col md={6}>
                  <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                    <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                      <FaHashtag className="me-2" />
                      رقم القضية
                    </strong>
                    <span style={{ fontSize: '1.1em' }}>{selectedSession.caseReference}</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                    <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                      <FaUniversity className="me-2" />
                      عنوان الجلسة
                    </strong>
                    <span style={{ fontSize: '1.1em' }}>{selectedSession.sessionTitle}</span>
                  </div>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                    <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                      <FaCalendarAlt className="me-2" />
                      تاريخ الجلسة
                    </strong>
                    <span style={{ fontSize: '1.1em' }}>{new Date(selectedSession.sessionDate).toLocaleString('ar-SA')}</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                    <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                      <FaUniversity className="me-2" />
                      اسم المحكمة
                    </strong>
                    <span style={{ fontSize: '1.1em' }}>{selectedSession.courtName || '-'}</span>
                  </div>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                    <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                      رقم القاعة
                    </strong>
                    <span style={{ fontSize: '1.1em' }}>{selectedSession.courtroom || '-'}</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                    <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                      نتيجة الجلسة
                    </strong>
                    <span style={{ fontSize: '1.1em' }}>{selectedSession.sessionResult || 'قيد الانتظار'}</span>
                  </div>
                </Col>
              </Row>

              {selectedSession.postponedToDate && (
                <Row className="mb-3">
                  <Col md={6}>
                    <div className="mb-3 p-3" style={{ background: 'rgba(255, 193, 7, 0.1)', borderRadius: '8px', borderLeft: '4px solid var(--warning-yellow)' }}>
                      <strong className="d-block mb-2" style={{ color: 'var(--warning-yellow)' }}>
                        <FaCalendarPlus className="me-2" />
                        تاريخ الجلسة المؤجلة
                      </strong>
                      <span style={{ fontSize: '1.1em' }}>{new Date(selectedSession.postponedToDate).toLocaleString('ar-SA')}</span>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3 p-3" style={{ background: 'rgba(255, 193, 7, 0.1)', borderRadius: '8px', borderLeft: '4px solid var(--warning-yellow)' }}>
                      <strong className="d-block mb-2" style={{ color: 'var(--warning-yellow)' }}>
                        <FaExclamationTriangle className="me-2" />
                        سبب التأجيل
                      </strong>
                      <span style={{ fontSize: '1.1em' }}>{selectedSession.postponementReason}</span>
                    </div>
                  </Col>
                </Row>
              )}

              {selectedSession.judgeComments && (
                <Row className="mb-3">
                  <Col md={12}>
                    <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                      <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                        <FaUserTie className="me-2" />
                        تعليقات القاضي
                      </strong>
                      <p style={{ fontSize: '1em', margin: 0, whiteSpace: 'pre-wrap' }}>{selectedSession.judgeComments}</p>
                    </div>
                  </Col>
                </Row>
              )}

              {selectedSession.lawyerNotes && (
                <Row className="mb-3">
                  <Col md={12}>
                    <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                      <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                        <FaUserCircle className="me-2" />
                        ملاحظات المحامي
                      </strong>
                      <p style={{ fontSize: '1em', margin: 0, whiteSpace: 'pre-wrap' }}>{selectedSession.lawyerNotes}</p>
                    </div>
                  </Col>
                </Row>
              )}

              {selectedSession.case && (
                <Row className="mb-3">
                  <Col md={12}>
                    <div className="p-3" style={{ background: 'rgba(38, 208, 206, 0.1)', borderRadius: '8px', borderLeft: '4px solid var(--primary-teal)' }}>
                      <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                        <FaHashtag className="me-2" />
                        معلومات القضية المرتبطة
                      </strong>
                      <div className="mt-2">
                        <span className="d-block mb-1"><strong>رقم القضية:</strong> {selectedSession.case.caseNumber}</span>
                        <span className="d-block mb-1"><strong>العنوان:</strong> {selectedSession.case.title}</span>
                        <span className="d-block"><strong>الحالة:</strong> {selectedSession.case.status}</span>
                      </div>
                    </div>
                  </Col>
                </Row>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer style={{ background: 'var(--bg-dark)', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <Button variant="secondary" onClick={handleCloseModal}>
            <FaArrowLeft className="me-2" />
            إغلاق
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal 
        show={showEditModal} 
        onHide={handleCloseEditModal} 
        size="lg"
        centered
        className="rtl-arabic arabic-text"
      >
        <Modal.Header closeButton style={{ background: 'linear-gradient(135deg, #1a2980, #26d0ce)', color: 'white' }}>
          <Modal.Title>
            <FaEdit className="me-2" />
            تعديل بيانات الجلسة
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ background: 'var(--bg-dark)', color: 'var(--text-light)' }}>
          {editFormData && (
            <Form>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      <FaHashtag className="me-2" />
                      رقم القضية
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="caseReference"
                      value={editFormData.caseReference || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      عنوان الجلسة
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="sessionTitle"
                      value={editFormData.sessionTitle || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      <FaCalendarAlt className="me-2" />
                      تاريخ الجلسة
                    </Form.Label>
                    <Form.Control
                      type="datetime-local"
                      name="sessionDate"
                      value={editFormData.sessionDate || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      <FaUniversity className="me-2" />
                      اسم المحكمة
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="courtName"
                      value={editFormData.courtName || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      رقم القاعة
                    </Form.Label>
                    <Form.Control
                      type="number"
                      name="courtroom"
                      value={editFormData.courtroom || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      نتيجة الجلسة
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="sessionResult"
                      value={editFormData.sessionResult || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      <FaCalendarPlus className="me-2" />
                      تاريخ الجلسة المؤجلة
                    </Form.Label>
                    <Form.Control
                      type="datetime-local"
                      name="postponedToDate"
                      value={editFormData.postponedToDate || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      سبب التأجيل
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="postponementReason"
                      value={editFormData.postponementReason || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={12}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      تعليقات القاضي
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="judgeComments"
                      value={editFormData.judgeComments || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={12}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      ملاحظات المحامي
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="lawyerNotes"
                      value={editFormData.lawyerNotes || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer style={{ background: 'var(--bg-dark)', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <Button variant="secondary" onClick={handleCloseEditModal}>
            <FaArrowLeft className="me-2" />
            إلغاء
          </Button>
          <Button variant="primary" onClick={handleSaveEdit}>
            <i className="fas fa-save me-2"></i>
            حفظ التغييرات
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Calendar;

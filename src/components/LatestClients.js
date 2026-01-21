import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Navbar, Nav, Modal, Form } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';

const LatestClients = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('');
  const [isAscending, setIsAscending] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [editFormData, setEditFormData] = useState({});


  const getCaseTypeText = (type) => ({ 'Corporate Law': 'قانون الشركات', 'Family Law': 'قانون الأسرة', 'Criminal Defense': 'الدفاع الجنائي', 'Real Estate': 'العقارات' })[type] || type;
  const getStatusText = (status) => ({ 'Active': 'نشط', 'Pending': 'قيد الانتظار', 'Completed': 'مكتمل' })[status] || status;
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

  useEffect(() => {
    fetchClients();
  }, [sortBy, isAscending, location.key, location.state]);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      let url = 'https://localhost:7021/api/Clients?';
      const params = new URLSearchParams();
      
      if (sortBy) {
        params.append('SortBy', sortBy);
        params.append('isAscending', isAscending);
      }
      
      url += params.toString();
      
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setClients(data);
      } else {
        console.error('Failed to fetch clients');
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = () => {
    setSortBy('');
    setIsAscending(true);
  };

  const handleBackToProfile = () => navigate('/profile');

  const handleViewClient = (client) => {
    setSelectedClient(client);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedClient(null);
  };

  const handleEditClient = (client) => {
    setEditingClient(client);
    setEditFormData({ ...client });
    setShowEditModal(true);
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingClient(null);
    setEditFormData({});
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveEdit = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`https://localhost:7021/api/Clients/${editFormData.clientId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          firstName: editFormData.firstName,
          lastName: editFormData.lastName,
          phoneNumber: editFormData.phoneNumber
        })
      });

      if (response.ok) {
        alert('تم تحديث بيانات العميل بنجاح');
        handleCloseEditModal();
        fetchClients();
      } else {
        const errorData = await response.text();
        throw new Error(errorData || 'فشل في تحديث العميل');
      }
    } catch (error) {
      alert(error.message || 'حدث خطأ أثناء تحديث العميل');
    }
  };

  const handleDeleteClient = async (client) => {
    if (!window.confirm(`هل أنت متأكد من حذف العميل "${client.firstName} ${client.lastName}"؟\nهذا الإجراء لا يمكن التراجع عنه.`)) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`https://localhost:7021/api/Clients/${client.clientId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        alert('تم حذف العميل بنجاح');
        fetchClients();
      } else {
        const errorData = await response.text();
        throw new Error(errorData || 'فشل في حذف العميل');
      }
    } catch (error) {
      alert(error.message || 'حدث خطأ أثناء حذف العميل');
    }
  };

  return (
    <div className="rtl-arabic arabic-text">
      <Navbar className="navbar-custom" expand="lg" fixed="top">
        <Container>
          <Navbar.Brand className="navbar-brand-custom">
            <i className="fas fa-balance-scale me-2"></i>
            موازين
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Button variant="outline-light" size="sm" onClick={handleBackToProfile}>
                <i className="fas fa-arrow-left me-2"></i>
                العودة للملف الشخصي
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="pt-5 mt-5">
        <div className="text-center mb-5 mt-5 pt-4" data-aos="fade-down">
          <h2 className="brand-title">
            <i className="fas fa-users me-3"></i>
            العملاء المضافين
          </h2>
          <p className="lead text-light opacity-75">
             العملاء المضافين إلى النظام
          </p>
        </div>

        <Row className="justify-content-center">
          <Col lg={12}>
            <Card className="glass-card" data-aos="fade-up">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="mb-0">
                    <i className="fas fa-list me-3"></i>
                    قائمة العملاء
                  </h4>
                  <div className="d-flex gap-3">
                    <Form.Select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="form-control-custom"
                      style={{ width: '200px' }}
                    >
                      <option value="">ترتيب حسب...</option>
                      <option value="FirstName">الاسم الأول</option>
                    </Form.Select>
                    <Button 
                      variant="outline-warning" 
                      onClick={handleClearFilters}
                      size="sm"
                    >
                      <i className="fas fa-redo me-2"></i>
                      إعادة تعيين
                    </Button>
                    <Button 
                      className="btn-primary-custom" 
                      onClick={() => navigate('/add-client')}
                    >
                      <i className="fas fa-plus me-2"></i>
                      إضافة عميل جديد
                    </Button>
                  </div>
                </div>

                <div className="table-responsive">
                  <Table className="table-custom">
                    <thead>
                      <tr>
                        <th>
                          <i className="fas fa-user me-2"></i>
                          اسم العميل
                        </th>
                        <th>
                          <i className="fas fa-phone me-2"></i>
                          رقم الهاتف
                        </th>
                        <th>
                          <i className="fas fa-calendar me-2"></i>
                          تاريخ الإضافة
                        </th>
                        <th>
                          <i className="fas fa-cog me-2"></i>
                          الإجراءات
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr>
                          <td colSpan="4" className="text-center py-5">
                            <div className="spinner-border text-primary" role="status">
                              <span className="visually-hidden">جاري التحميل...</span>
                            </div>
                            <p className="mt-3 text-light">جاري تحميل العملاء...</p>
                          </td>
                        </tr>
                      ) : clients.length > 0 ? (
                        clients.map((client, index) => (
                          <tr key={client.clientId} data-aos="fade-up" data-aos-delay={index * 100}>
                            <td>
                              <div className="d-flex align-items-center">
                                <i className="fas fa-user-circle fa-2x me-3 text-primary opacity-75"></i>
                                <strong>{`${client.firstName} ${client.lastName}`}</strong>
                              </div>
                            </td>
                            <td className="text-light opacity-75">
                              <i className="fas fa-phone me-2"></i>
                              {client.phoneNumber || '-'}
                            </td>
                            <td className="text-light opacity-75 date-display">
                              {client.createdDate ? new Date(client.createdDate).toLocaleDateString('ar-SA') : '-'}
                            </td>
                            <td>
                              <div className="btn-group" role="group">
                                <Button 
                                  variant="outline-light" 
                                  size="sm" 
                                  title="عرض التفاصيل"
                                  onClick={() => handleViewClient(client)}
                                >
                                  <i className="fas fa-eye"></i>
                                </Button>
                                <Button 
                                  variant="outline-primary" 
                                  size="sm" 
                                  title="تعديل العميل"
                                  onClick={() => handleEditClient(client)}
                                >
                                  <i className="fas fa-edit"></i>
                                </Button>
                                <Button 
                                  variant="outline-danger" 
                                  size="sm" 
                                  title="حذف العميل"
                                  onClick={() => handleDeleteClient(client)}
                                >
                                  <i className="fas fa-trash"></i>
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center py-5">
                            <i className="fas fa-user-slash fa-3x text-muted mb-3"></i>
                            <p className="text-light">لا يوجد عملاء</p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </div>

                <div className="text-center mt-4">
                  <p className="text-light opacity-75">
                    <i className="fas fa-info-circle me-2"></i>
                    إجمالي العملاء: {clients.length} • عدد القضايا: {clients.reduce((sum, c) => sum + (c.cases?.length || 0), 0)}
                  </p>
                </div>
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
            <i className="fas fa-user-circle me-2"></i>
            تفاصيل العميل
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ background: 'var(--bg-dark)', color: 'var(--text-light)' }}>
          {selectedClient && (
            <div>
              <Row className="mb-3">
                <Col md={6}>
                  <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                    <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                      <i className="fas fa-user me-2"></i>
                      اسم العميل
                    </strong>
                    <span style={{ fontSize: '1.1em' }}>{`${selectedClient.firstName} ${selectedClient.lastName}`}</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                    <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                      <i className="fas fa-phone me-2"></i>
                      رقم الهاتف
                    </strong>
                    <span style={{ fontSize: '1.1em', direction: 'ltr', display: 'inline-block' }}>{selectedClient.phoneNumber || '-'}</span>
                  </div>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={12}>
                  <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                    <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                      <i className="fas fa-calendar me-2"></i>
                      تاريخ الإضافة
                    </strong>
                    <span style={{ fontSize: '1.1em' }}>{selectedClient.createdDate ? new Date(selectedClient.createdDate).toLocaleDateString('ar-SA') : '-'}</span>
                  </div>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={12}>
                  <div className="p-3" style={{ background: 'rgba(38, 208, 206, 0.1)', borderRadius: '8px', borderLeft: '4px solid var(--primary-teal)' }}>
                    <strong className="d-block mb-3" style={{ color: 'var(--primary-teal)' }}>
                      <i className="fas fa-briefcase me-2"></i>
                      قضايا العميل ({selectedClient.cases?.length || 0})
                    </strong>
                    {selectedClient.cases && selectedClient.cases.length > 0 ? (
                      <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                        {selectedClient.cases.map((caseItem, index) => (
                          <div key={caseItem.caseId || index} className="d-flex justify-content-between align-items-center p-2 mb-2" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px' }}>
                            <div>
                              <i className="fas fa-file-alt me-2 text-primary"></i>
                              <strong>{caseItem.title}</strong>
                              <small className="d-block text-muted mt-1">رقم القضية: {caseItem.caseNumber}</small>
                            </div>
                            <span className={`badge ${caseItem.status === 'مكتملة' ? 'bg-success' : caseItem.status === 'جارية' ? 'bg-primary' : 'bg-warning'}`}>
                              {caseItem.status || 'بداية'}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted mb-0">لا توجد قضايا مرتبطة بهذا العميل</p>
                    )}
                  </div>
                </Col>
              </Row>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer style={{ background: 'var(--bg-dark)', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <Button variant="secondary" onClick={handleCloseModal}>
            <i className="fas fa-times me-2"></i>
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
            <i className="fas fa-edit me-2"></i>
            تعديل بيانات العميل
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ background: 'var(--bg-dark)', color: 'var(--text-light)' }}>
          {editFormData && (
            <Form>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      <i className="fas fa-user me-2"></i>
                      الاسم الأول *
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="firstName"
                      value={editFormData.firstName || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      <i className="fas fa-user me-2"></i>
                      الاسم الأخير *
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="lastName"
                      value={editFormData.lastName || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={12}>
                  <Form.Group>
                    <Form.Label style={{ color: 'var(--primary-teal)' }}>
                      <i className="fas fa-phone me-2"></i>
                      رقم الهاتف *
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="phoneNumber"
                      value={editFormData.phoneNumber || ''}
                      onChange={handleEditInputChange}
                      className="form-control-custom"
                      style={{ direction: 'ltr' }}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer style={{ background: 'var(--bg-dark)', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <Button variant="secondary" onClick={handleCloseEditModal}>
            <i className="fas fa-times me-2"></i>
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

export default LatestClients;

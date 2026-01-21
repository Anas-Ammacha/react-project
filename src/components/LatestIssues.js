import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Navbar, Nav, Badge, Form, Modal, ListGroup } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';

const LatestIssues = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterQuery, setFilterQuery] = useState('');
  const [filterOn, setFilterOn] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [isAscending, setIsAscending] = useState(true);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);
  const [caseFiles, setCaseFiles] = useState([]);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editFormData, setEditFormData] = useState({});
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const priorityMap = {
    'Urgent': 'bg-danger',
    'High': 'bg-warning',
    'Medium': 'bg-info',
    'Low': 'bg-secondary'
  };

  const priorityTextMap = {
    'Urgent': 'عاجل',
    'High': 'عالي',
    'Medium': 'متوسط',
    'Low': 'منخفض'
  };

  const statusMap = {
    'Active': 'status-active',
    'Pending': 'status-pending',
    'Completed': 'status-completed'
  };

  useEffect(() => {
    fetchCases();
  }, [filterQuery, filterOn, statusFilter, sortBy, isAscending, location.key]);

  const fetchCases = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      let url = 'https://localhost:7021/api/Cases?';
      const params = new URLSearchParams();
      
      if (filterQuery && filterOn) {
        params.append('FilterOn', filterOn);
        params.append('FilterQuery', filterQuery);
      }
      if (statusFilter) {
        params.append('FilterOn', 'Status');
        params.append('FilterQuery', statusFilter);
      }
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
        setCases(data);
      } else {
        console.error('Failed to fetch cases');
      }
    } catch (error) {
      console.error('Error fetching cases:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToProfile = () => {
    navigate('/profile');
  };

  const handleSearch = () => {
    fetchCases();
  };

  const handleClearFilters = () => {
    setFilterQuery('');
    setFilterOn('');
    setStatusFilter('');
    setSortBy('');
    setIsAscending(true);
  };

  const handleViewCase = async (caseItem) => {
    setSelectedCase(caseItem);
    setShowViewModal(true);
    await fetchCaseFiles(caseItem.caseId);
  };

  const handleCloseViewModal = () => {
    setShowViewModal(false);
    setSelectedCase(null);
    setCaseFiles([]);
  };

  const fetchCaseFiles = async (caseId) => {
    try {
      setLoadingFiles(true);
      const token = localStorage.getItem('token');
      const response = await fetch(`https://localhost:7021/api/Cases/${caseId}/files`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setCaseFiles(data);
      } else {
        console.error('Failed to fetch case files');
      }
    } catch (error) {
      console.error('Error fetching case files:', error);
    } finally {
      setLoadingFiles(false);
    }
  };

  const handleFileUpload = async (event) => {
    const files = event.target.files;
    if (!files || files.length === 0 || !selectedCase) return;

    try {
      setUploadingFile(true);
      const token = localStorage.getItem('token');
      const formData = new FormData();
      
      for (let i = 0; i < files.length; i++) {
        formData.append('Files', files[i]);
      }
      formData.append('FileDescription', 'ملف القضية');

      const response = await fetch(`https://localhost:7021/api/Cases/${selectedCase.caseId}/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (response.ok) {
        alert('تم رفع الملفات بنجاح');
        await fetchCaseFiles(selectedCase.caseId);
        event.target.value = '';
      } else {
        throw new Error('فشل في رفع الملفات');
      }
    } catch (error) {
      alert(error.message || 'حدث خطأ أثناء رفع الملفات');
    } finally {
      setUploadingFile(false);
    }
  };

  const handleDownloadFile = async (fileId, fileName) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`https://localhost:7021/api/Cases/${selectedCase.caseId}/files/${fileId}/download`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        throw new Error('فشل في تحميل الملف');
      }
    } catch (error) {
      alert(error.message || 'حدث خطأ أثناء تحميل الملف');
    }
  };

  const handleDeleteFile = async (fileId) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا الملف؟')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`https://localhost:7021/api/Cases/${selectedCase.caseId}/files/${fileId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        alert('تم حذف الملف بنجاح');
        await fetchCaseFiles(selectedCase.caseId);
      } else {
        throw new Error('فشل في حذف الملف');
      }
    } catch (error) {
      alert(error.message || 'حدث خطأ أثناء حذف الملف');
    }
  };

  const handleEditCase = (caseItem) => {
    setEditFormData({
      caseId: caseItem.caseId,
      title: caseItem.title || '',
      description: caseItem.description || '',
      status: caseItem.status || 'بداية',
      caseNumber: caseItem.caseNumber || '',
      opponentName: caseItem.opponentName || '',
      clientId: caseItem.clientId,
      createdDate: caseItem.createdDate
    });
    setShowEditModal(true);
  };

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateCase = async () => {
    try {
      setUpdating(true);
      const token = localStorage.getItem('token');
      
      const response = await fetch(`https://localhost:7021/api/Cases/${editFormData.caseId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: editFormData.title,
          description: editFormData.description,
          status: editFormData.status,
          caseNumber: editFormData.caseNumber,
          opponentName: editFormData.opponentName,
          clientId: editFormData.clientId,
          createdDate: editFormData.createdDate
        })
      });

      if (response.ok) {
        alert('تم تحديث القضية بنجاح');
        setShowEditModal(false);
        fetchCases();
      } else {
        const errorData = await response.text();
        throw new Error(errorData || 'فشل في تحديث القضية');
      }
    } catch (error) {
      alert(error.message || 'حدث خطأ أثناء تحديث القضية');
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteCase = async (caseItem) => {
    if (!window.confirm(`هل أنت متأكد من حذف القضية "${caseItem.title}"؟\nهذا الإجراء لا يمكن التراجع عنه.`)) return;

    try {
      setDeleting(caseItem.caseId);
      const token = localStorage.getItem('token');
      
      const response = await fetch(`https://localhost:7021/api/Cases/${caseItem.caseId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        alert('تم حذف القضية بنجاح');
        fetchCases();
      } else {
        const errorData = await response.text();
        throw new Error(errorData || 'فشل في حذف القضية');
      }
    } catch (error) {
      alert(error.message || 'حدث خطأ أثناء حذف القضية');
    } finally {
      setDeleting(null);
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
              <Button 
                variant="outline-light" 
                size="sm"
                onClick={handleBackToProfile}
              >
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
            <i className="fas fa-briefcase me-3"></i>
            القضايا المضافة
          </h2>
          <p className="lead text-light opacity-75">
            آخر القضايا المضافة إلى النظام
          </p>
        </div>

        <Row className="justify-content-center">
          <Col lg={12}>
            <Card className="glass-card" data-aos="fade-up">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="mb-0">
                    <i className="fas fa-list me-3"></i>
                    قائمة القضايا
                  </h4>
                  <div className="d-flex gap-3">
                    <Form.Select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="form-control-custom"
                      style={{ width: '200px' }}
                    >
                      <option value="">ترتيب حسب...</option>
                      <option value="CaseNumber">رقم القضية</option>
                      <option value="CreatedDate">تاريخ الإضافة</option>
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
                      onClick={() => navigate('/add-case')}
                    >
                      <i className="fas fa-plus me-2"></i>
                      اضافة قضية
                    </Button>
                  </div>
                </div>

                <div className="table-responsive">
                  <Table className="table-custom">
                    <thead>
                      <tr>
                        <th>
                          <i className="fas fa-file-alt me-2"></i>
                          عنوان القضية
                        </th>
                        <th>
                          <i className="fas fa-hashtag me-2"></i>
                          رقم القضية
                        </th>
                        <th>
                          <i className="fas fa-user me-2"></i>
                          العميل
                        </th>
                        <th>
                          <i className="fas fa-info-circle me-2"></i>
                          الحالة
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
                          <td colSpan="6" className="text-center py-5">
                            <div className="spinner-border text-primary" role="status">
                              <span className="visually-hidden">جاري التحميل...</span>
                            </div>
                            <p className="mt-3 text-light">جاري تحميل القضايا...</p>
                          </td>
                        </tr>
                      ) : cases.length > 0 ? (
                        cases.map((caseItem, index) => (
                          <tr key={caseItem.caseId} data-aos="fade-up" data-aos-delay={index * 100}>
                            <td>
                              <div className="d-flex align-items-center">
                                <i className="fas fa-file-alt fa-lg me-3 text-primary opacity-75"></i>
                                <strong>{caseItem.title}</strong>
                              </div>
                            </td>
                            <td>
                              <span className="text-light">{caseItem.caseNumber || '-'}</span>
                            </td>
                            <td>
                              <div className="d-flex align-items-center">
                                <i className="fas fa-user-circle fa-lg me-3 text-success opacity-75"></i>
                                {caseItem.clientName || caseItem.client?.firstName + ' ' + caseItem.client?.lastName || 'غير محدد'}
                              </div>
                            </td>
                            <td>
                              <span className={`status-badge ${
                                caseItem.status === 'بداية' ? 'status-pending' :
                                caseItem.status === 'جارية' ? 'status-active' :
                                caseItem.status === 'مكتملة' ? 'status-completed' :
                                caseItem.status === 'معلقة' ? 'status-pending' : 'status-pending'
                              }`}>
                                {caseItem.status || 'بداية'}
                              </span>
                            </td>
                            <td className="text-light opacity-75 date-display">
                              {caseItem.createdDate ? new Date(caseItem.createdDate).toLocaleDateString('ar-SA') : '-'}
                            </td>
                            <td>
                              <div className="btn-group" role="group">
                                <Button 
                                  variant="outline-light" 
                                  size="sm"
                                  title="عرض التفاصيل"
                                  onClick={() => handleViewCase(caseItem)}
                                >
                                  <i className="fas fa-eye"></i>
                                </Button>
                                <Button 
                                  variant="outline-primary" 
                                  size="sm"
                                  title="تعديل القضية"
                                  onClick={() => handleEditCase(caseItem)}
                                >
                                  <i className="fas fa-edit"></i>
                                </Button>
                                <Button 
                                  variant="outline-danger" 
                                  size="sm"
                                  title="حذف القضية"
                                  onClick={() => handleDeleteCase(caseItem)}
                                  disabled={deleting === caseItem.caseId}
                                >
                                  {deleting === caseItem.caseId ? (
                                    <span className="spinner-border spinner-border-sm" role="status"></span>
                                  ) : (
                                    <i className="fas fa-trash"></i>
                                  )}
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="text-center py-5">
                            <i className="fas fa-folder-open fa-3x text-muted mb-3"></i>
                            <p className="text-light">لا توجد قضايا مطابقة للبحث</p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </div>

                <div className="text-center mt-4">
                  <p className="text-light opacity-75">
                    <i className="fas fa-info-circle me-2"></i>
                    إجمالي القضايا: {cases.length} • القضايا النشطة: {cases.filter(c => c.status === 'Active').length}
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Modal 
        show={showViewModal} 
        onHide={handleCloseViewModal} 
        size="lg"
        centered
        className="rtl-arabic arabic-text"
      >
        <Modal.Header closeButton style={{ background: 'linear-gradient(135deg, #1a2980, #26d0ce)', color: 'white' }}>
          <Modal.Title>
            <i className="fas fa-folder-open me-2"></i>
            تفاصيل القضية والملفات
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ background: 'var(--bg-dark)', color: 'var(--text-light)' }}>
          {selectedCase && (
            <>
              <Row className="mb-4">
                <Col md={6}>
                  <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                    <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                      <i className="fas fa-hashtag me-2"></i>
                      رقم القضية
                    </strong>
                    <span style={{ fontSize: '1.1em' }}>{selectedCase.caseNumber}</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3 p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                    <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                      <i className="fas fa-file-alt me-2"></i>
                      عنوان القضية
                    </strong>
                    <span style={{ fontSize: '1.1em' }}>{selectedCase.title}</span>
                  </div>
                </Col>
              </Row>

              <Row className="mb-4">
                <Col md={12}>
                  <div className="p-3" style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>
                    <strong className="d-block mb-2" style={{ color: 'var(--primary-teal)' }}>
                      <i className="fas fa-align-right me-2"></i>
                      الوصف
                    </strong>
                    <span>{selectedCase.description || 'لا يوجد وصف'}</span>
                  </div>
                </Col>
              </Row>

              <div className="mb-3">
                <h5 style={{ color: 'var(--primary-teal)', borderBottom: '2px solid var(--primary-teal)', paddingBottom: '10px' }}>
                  <i className="fas fa-paperclip me-2"></i>
                  ملفات القضية ({caseFiles.length})
                </h5>
              </div>

              <div className="mb-3">
                <Form.Group>
                  <Form.Label style={{ color: 'var(--primary-teal)' }}>
                    <i className="fas fa-upload me-2"></i>
                    رفع ملفات جديدة
                  </Form.Label>
                  <Form.Control
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    disabled={uploadingFile}
                    className="form-control-custom"
                    accept=".pdf,.docx,.doc,.jpg,.jpeg,.png"
                  />
                  <Form.Text style={{ color: 'var(--text-muted)' }}>
                    الملفات المسموحة: PDF, DOCX, DOC, JPG, PNG (حد أقصى 10 ميجابايت)
                  </Form.Text>
                  {uploadingFile && (
                    <div className="mt-2">
                      <div className="spinner-border spinner-border-sm text-primary me-2" role="status"></div>
                      <span>جاري رفع الملفات...</span>
                    </div>
                  )}
                </Form.Group>
              </div>

              {loadingFiles ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status"></div>
                  <p className="mt-2">جاري تحميل الملفات...</p>
                </div>
              ) : caseFiles.length > 0 ? (
                <ListGroup className="mb-3">
                  {caseFiles.map((file) => (
                    <ListGroup.Item 
                      key={file.fileId}
                      className="d-flex justify-content-between align-items-center"
                      style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', color: 'var(--text-light)' }}
                    >
                      <div className="d-flex align-items-center flex-grow-1">
                        <i className={`fas fa-file${file.fileExtention === '.pdf' ? '-pdf' : file.fileExtention.includes('doc') ? '-word' : '-image'} fa-2x me-3`} style={{ color: 'var(--primary-teal)' }}></i>
                        <div>
                          <strong>{file.fileName}</strong>
                          <div className="text-muted small">
                            {file.fileDescription && <span className="me-3">{file.fileDescription}</span>}
                            <span className="me-3">{(file.fileSizeinBytes / 1024).toFixed(2)} KB</span>
                            <span>{new Date(file.uploadDate).toLocaleDateString('ar-SA')}</span>
                          </div>
                        </div>
                      </div>
                      <div className="btn-group">
                        <Button 
                          variant="outline-primary" 
                          size="sm"
                          onClick={() => handleDownloadFile(file.fileId, file.fileName)}
                          title="تحميل الملف"
                        >
                          <i className="fas fa-download"></i>
                        </Button>
                        <Button 
                          variant="outline-danger" 
                          size="sm"
                          onClick={() => handleDeleteFile(file.fileId)}
                          title="حذف الملف"
                        >
                          <i className="fas fa-trash"></i>
                        </Button>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              ) : (
                <div className="text-center py-4" style={{ background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px' }}>
                  <i className="fas fa-folder-open fa-3x text-muted mb-3"></i>
                  <p className="text-muted">لا توجد ملفات لهذه القضية</p>
                </div>
              )}
            </>
          )}
        </Modal.Body>
        <Modal.Footer style={{ background: 'var(--bg-dark)', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <Button variant="secondary" onClick={handleCloseViewModal}>
            <i className="fas fa-times me-2"></i>
            إغلاق
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Edit Case Modal */}
      <Modal 
        show={showEditModal} 
        onHide={() => setShowEditModal(false)} 
        size="lg"
        centered
        className="rtl-arabic arabic-text"
      >
        <Modal.Header closeButton style={{ background: 'linear-gradient(135deg, #1a2980, #26d0ce)', color: 'white' }}>
          <Modal.Title>
            <i className="fas fa-edit me-2"></i>
            تعديل القضية
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ background: 'var(--bg-dark)', color: 'var(--text-light)' }}>
          <Form>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label style={{ color: 'var(--primary-teal)' }}>
                    <i className="fas fa-heading me-2"></i>
                    عنوان القضية *
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    value={editFormData.title || ''}
                    onChange={handleEditFormChange}
                    className="form-control-custom"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label style={{ color: 'var(--primary-teal)' }}>
                    <i className="fas fa-hashtag me-2"></i>
                    رقم القضية *
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="caseNumber"
                    value={editFormData.caseNumber || ''}
                    onChange={handleEditFormChange}
                    className="form-control-custom"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label style={{ color: 'var(--primary-teal)' }}>
                    <i className="fas fa-user-tie me-2"></i>
                    الخصم
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="opponentName"
                    value={editFormData.opponentName || ''}
                    onChange={handleEditFormChange}
                    className="form-control-custom"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label style={{ color: 'var(--primary-teal)' }}>
                    <i className="fas fa-info-circle me-2"></i>
                    الحالة
                  </Form.Label>
                  <Form.Select
                    name="status"
                    value={editFormData.status || ''}
                    onChange={handleEditFormChange}
                    className="form-control-custom"
                  >
                    <option value="بداية">بداية</option>
                    <option value="جارية">جارية</option>
                    <option value="مكتملة">مكتملة</option>
                    <option value="معلقة">معلقة</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label style={{ color: 'var(--primary-teal)' }}>
                <i className="fas fa-align-right me-2"></i>
                الوصف
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={editFormData.description || ''}
                onChange={handleEditFormChange}
                className="form-control-custom"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer style={{ background: 'var(--bg-dark)', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            <i className="fas fa-times me-2"></i>
            إلغاء
          </Button>
          <Button 
            variant="primary" 
            onClick={handleUpdateCase}
            disabled={updating}
            style={{ background: 'linear-gradient(135deg, #1a2980, #26d0ce)', border: 'none' }}
          >
            {updating ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                جاري الحفظ...
              </>
            ) : (
              <>
                <i className="fas fa-save me-2"></i>
                حفظ التغييرات
              </>
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default LatestIssues;

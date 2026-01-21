import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';

const AddCase = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('success');
  
  const [clients, setClients] = useState([]); //بتخزن العملاء اللي جايين من السيرفر
  const [loadingClients, setLoadingClients] = useState(true);// بتعرفنا اذا البيانات لسا عم تتحمل لحتى ما تخلي المستخدم يختار قبل ما تجي البيانات
  const [isSubmitting, setIsSubmitting] = useState(false); // بتوقف الازرار و بتمنع الارسال المتكرر

  const [caseData, setCaseData] = useState({ //الانبوت لمعلومات القضية
    caseNumber: '',
    title: '',
    description: '',
    opponentName: '',
    clientId: '',
    status: 'بداية'
  });

  useEffect(() => {   // بتتنفذ مرة وحدة بس ليجيب الكلينت من الAPI
    fetchClients();
  }, [location.key, location.state]);

  const fetchClients = async () => { 
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('https://localhost:7021/api/Clients?PageSize=1000', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setClients(data);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
    } finally {
      setLoadingClients(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target; 
    setCaseData(prev => ({ ...prev, [name]: value }));//لاسناد القيم يلي فوتناها
  };

  const validateForm = () => {
    if (!caseData.caseNumber.trim() || !caseData.title.trim()) {
      setAlertMessage('يرجى إدخال رقم القضية والعنوان'); // التنبيه او الملاحظة
      setAlertType('danger'); // لون الكتابة
      setShowAlert(true); // اظهارها او اخفائها
      return false;
    }
    if (!caseData.clientId) {
      setAlertMessage('يرجى اختيار العميل');
      setAlertType('danger');
      setShowAlert(true);
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => { // 
    e.preventDefault(); // يمنع اعادة تحميل الصفحة
    setShowAlert(false); // يخفي التنبيهات القديمة 

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      
      const casePayload = {
        ...caseData,
        filingDate: new Date().toISOString(),
        createdDate: new Date().toISOString()
      };

      const response = await fetch('https://localhost:7021/api/Cases', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(casePayload)
      });

      if (!response.ok) {
        let errorMessage = 'فشل في إضافة القضية';
        const textError = await response.text();
        try {
          const errorData = JSON.parse(textError);
          if (errorData.errors) {
            errorMessage = Object.values(errorData.errors).flat().join(', ');
          } else if (errorData.title) {
            errorMessage = errorData.title;
          } else if (errorData.message) {
            errorMessage = errorData.message;
          }
        } catch {
          if (textError) errorMessage = textError;
        }
        throw new Error(errorMessage);
      }

      const newCase = await response.json();

      setAlertMessage(`تم إضافة القضية ${caseData.title} بنجاح`); 
      setAlertType('success');
      setShowAlert(true);

      setTimeout(() => {
        navigate('/profile');
      }, 2000);
    } catch (error) {
      setAlertMessage(error.message || 'حدث خطأ أثناء إضافة القضية');
      setAlertType('danger');
      setShowAlert(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => navigate('/profile'); // هذا التابع بياخدك للهوم بيج
  const handleAddNewClient = () => navigate('/add-client'); //عرفنا تابع لحتى ياخدك للصفحة المطلوبة
// تالت لكلاس لوضع شكل الحقيبة 
  return (
    <div className="rtl-arabic arabic-text">
      <Container className="pt-5 mt-4 pb-5">
        <div className="text-center mb-5">
          <h2 className="brand-title">
            <i className="fas fa-briefcase me-3"></i> 
            إضافة قضية جديدة
          </h2> 
        </div>

        {showAlert && (
          <Alert 
            variant={alertType} 
            className="mb-4" 
            dismissible 
            onClose={() => setShowAlert(false)}
          >
            <i className={`fas ${alertType === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'} me-2`}></i>
            {alertMessage}
          </Alert>
        )}

        <Card className="glass-card">
          <Card.Body className="p-4">
            <Form onSubmit={handleSubmit}>
              <div className="mb-4">
                <h4 className="mb-4">
                  <i className="fas fa-user me-2 text-primary"></i>
                  اختيار العميل
                </h4>
                <Row>
                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-user-circle me-2"></i>العميل *
                      </Form.Label>
                      <div className="d-flex gap-2">
                        <Form.Select
                          name="clientId"
                          value={caseData.clientId}
                          onChange={handleInputChange}
                          className="form-control-custom"
                          required
                          disabled={isSubmitting || loadingClients}
                        >
                          <option value="">
                            {loadingClients ? 'جاري التحميل...' : 'اختر العميل'}
                          </option>
                          {clients.map(client => (
                            <option key={client.clientId} value={client.clientId}>
                              {client.firstName} {client.lastName} {client.phoneNumber ? `- ${client.phoneNumber}` : ''}
                            </option>
                          ))}
                        </Form.Select>
                        <Button
                          variant="outline-light" // لون الزر
                          onClick={handleAddNewClient}// تابع لحتى يأخذك للصفحة المطلوبة
                          className="px-3"// حجم الزر
                          title="إضافة عميل جديد" 
                        >
                          <i className="fas fa-plus"></i>
                        </Button>
                      </div>
                      <Form.Text className="text-muted">
                        إذا لم تجد العميل، انقر على زر + لإضافة عميل جديد
                      </Form.Text>
                    </Form.Group>
                  </Col>
                </Row>
              </div>

              <div className="mb-4">
                <h4 className="mb-4">
                  <i className="fas fa-briefcase me-2 text-primary"></i>
                  معلومات القضية
                </h4>
                <Row> 
                  <Col md={6} className="mb-3"> 
                    <Form.Group> 
                      <Form.Label className="text-light">
                        <i className="fas fa-hashtag me-2"></i>رقم القضية *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="caseNumber"
                        value={caseData.caseNumber}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أدخل رقم القضية"
                        required
                        disabled={isSubmitting}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-heading me-2"></i>عنوان القضية *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="title"
                        value={caseData.title}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أدخل عنوان القضية"
                        required
                        disabled={isSubmitting}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-user-tie me-2"></i>اسم الخصم
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="opponentName"
                        value={caseData.opponentName}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أدخل اسم الخصم"
                        disabled={isSubmitting}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-info-circle me-2"></i>حالة القضية
                      </Form.Label>
                      <Form.Select
                        name="status"
                        value={caseData.status}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        disabled={isSubmitting}
                      >
                        <option value="بداية">بداية</option>
                        <option value="قيد المعالجة">قيد المعالجة</option>
                        <option value="مكتملة">مكتملة</option>
                        <option value="مؤجلة">مؤجلة</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label className="text-light">
                        <i className="fas fa-file-alt me-2"></i>وصف القضية
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        name="description"
                        value={caseData.description}
                        onChange={handleInputChange}
                        className="form-control-custom"
                        placeholder="أدخل وصف تفصيلي للقضية"
                        disabled={isSubmitting}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>

              <div className="d-flex justify-content-between align-items-center">
                <Button 
                  variant="secondary" 
                  onClick={handleCancel}
                  className="btn-secondary-custom"
                  disabled={isSubmitting}
                >
                  <i className="fas fa-times me-2"></i>
                  إلغاء
                </Button>

                <div>
                  <Button 
                    type="button"
                    variant="outline-light"
                    className="me-3" // 
                    onClick={() => {
                      setCaseData({
                        caseNumber: '',
                        title: '',
                        description: '',
                        opponentName: '',
                        clientId: '',
                        status: 'بداية'
                      });
                      setShowAlert(false);
                    }}
                    disabled={isSubmitting}
                  >
                    <i className="fas fa-redo me-2"></i>
                    إعادة تعيين
                  </Button>

                  <Button 
                    type="submit" 
                    className="btn-primary-custom pulse-effect"
                    disabled={isSubmitting}
                  >
                    <i className={`fas ${isSubmitting ? 'fa-spinner fa-spin' : 'fa-save'} me-2`}></i>
                    {isSubmitting ? 'جاري الإضافة...' : 'إضافة القضية'}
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

export default AddCase;

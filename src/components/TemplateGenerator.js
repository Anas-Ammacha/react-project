import React, { useState, useEffect } from 'react';
import { Container, Card, Button, Form, Row, Col, Modal, Spinner, Alert, Accordion } from 'react-bootstrap';
import { FaArrowRight, FaFilePdf, FaSave, FaPlus, FaTrash, FaFolder, FaFileContract } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import templateApi from '../services/api/templateApi';

const TemplateGenerator = () => {
  const navigate = useNavigate();
  const { templateId } = useParams();
  
  const [categories, setCategories] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [templateStructure, setTemplateStructure] = useState(null);
  
  const [formData, setFormData] = useState({});
  const [sections, setSections] = useState({});
  
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [cases, setCases] = useState([]);
  const [loadingCases, setLoadingCases] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [selectedCaseId, setSelectedCaseId] = useState('');

  const API_BASE_URL = 'https://localhost:7021';

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories();
    fetchCases();
  }, []);

  // Fetch template if templateId is provided in URL
  useEffect(() => {
    if (templateId) {
      fetchTemplateDetails(templateId);
    }
  }, [templateId]);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/Category`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      } else {
        setCategories([]);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchTemplatesByCategory = async (categoryId) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/Template/category/${categoryId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setTemplates(data);
      } else {
        setTemplates([]);
      }
    } catch (error) {
      console.error('Error fetching templates:', error);
      setTemplates([]);
    } finally {
      setSelectedCategory(categoryId);
      setLoading(false);
    }
  };

  // Normalize structure from backend (handles both PascalCase and camelCase)
  const normalizeStructure = (structure) => {
    return {
      templateName: structure.templateName || structure.TemplateName || '',
      singleVariables: (structure.singleVariables || structure.SingleVariables || []).map(v => ({
        name: v.name || v.Name,
        type: v.type || v.Type || 'text',
        required: v.required ?? v.Required ?? true
      })),
      sections: (structure.sections || structure.Sections || []).map(s => ({
        sectionName: s.sectionName || s.SectionName,
        supportsMultiple: s.supportsMultiple ?? s.SupportsMultiple ?? true,
        fields: (s.fields || s.Fields || []).map(f => ({
          name: f.name || f.Name,
          type: f.type || f.Type || 'text',
          required: f.required ?? f.Required ?? true
        }))
      }))
    };
  };

  const fetchTemplateDetails = async (id) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/Template/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const template = await response.json();
        setSelectedTemplate(template);
        // Parse the variables JSON to get template structure (extracted by backend)
        const variablesJson = template.variablesJson || template.VariablesJson;
        if (variablesJson) {
          const rawStructure = JSON.parse(variablesJson);
          const structure = normalizeStructure(rawStructure);
          setTemplateStructure(structure);
          initializeFormData(structure);
        } else {
          setError('القالب لا يحتوي على متغيرات');
        }
      } else {
        setError('فشل في تحميل القالب');
      }
    } catch (error) {
      console.error('Error fetching template details:', error);
      setError('خطأ في الاتصال بالسيرفر');
    } finally {
      setLoading(false);
    }
  };

  const fetchCases = async () => {
    try {
      setLoadingCases(true);
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/Cases`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      if (response.ok) {
        const data = await response.json();
        setCases(data);
      }
    } catch (err) {
      console.error('Error fetching cases:', err);
    } finally {
      setLoadingCases(false);
    }
  };

  const initializeFormData = (structure) => {
    const initialData = {};
    const initialSections = {};

    // Initialize single variables
    if (structure.singleVariables) {
      structure.singleVariables.forEach(variable => {
        initialData[variable.name] = '';
      });
    }

    // Initialize sections with one empty entry each
    if (structure.sections) {
      structure.sections.forEach(section => {
        initialSections[section.sectionName] = [{}];
        section.fields.forEach(field => {
          initialSections[section.sectionName][0][field.name] = '';
        });
      });
    }

    setFormData(initialData);
    setSections(initialSections);
  };

  const handleInputChange = (fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const handleSectionInputChange = (sectionName, index, fieldName, value) => {
    setSections(prev => {
      const newSections = { ...prev };
      if (!newSections[sectionName]) {
        newSections[sectionName] = [{}];
      }
      if (!newSections[sectionName][index]) {
        newSections[sectionName][index] = {};
      }
      newSections[sectionName][index][fieldName] = value;
      return newSections;
    });
  };

  const addSectionEntry = (sectionName, fields) => {
    setSections(prev => {
      const newEntry = {};
      fields.forEach(field => {
        newEntry[field.name] = '';
      });
      return {
        ...prev,
        [sectionName]: [...(prev[sectionName] || []), newEntry]
      };
    });
  };

  const removeSectionEntry = (sectionName, index) => {
    setSections(prev => {
      const newSection = [...prev[sectionName]];
      newSection.splice(index, 1);
      return {
        ...prev,
        [sectionName]: newSection.length > 0 ? newSection : [{}]
      };
    });
  };

  const prepareDataForSubmission = () => {
    const singleVariables = Object.entries(formData).map(([key, value]) => ({
      key,
      value
    }));

    const sectionsData = Object.entries(sections).map(([key, value]) => ({
      key,
      value: value.filter(entry => Object.values(entry).some(v => v !== ''))
    }));

    return {
      singleVariables,
      sections: sectionsData
    };
  };

  const handleGeneratePdf = async () => {
    try {
      setGenerating(true);
      setError('');
      
      const data = prepareDataForSubmission();
      const blob = await templateApi.generatePdf(selectedTemplate.templateId, data);
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${selectedTemplate.name}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      setSuccess('تم إنشاء ملف PDF بنجاح');
    } catch (err) {
      setError('فشل في إنشاء ملف PDF');
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveToCase = async () => {
    if (!selectedCaseId) {
      setError('يرجى اختيار قضية');
      return;
    }

    try {
      setGenerating(true);
      const data = prepareDataForSubmission();
      await templateApi.saveToCase(selectedTemplate.templateId, selectedCaseId, data);
      setSuccess('تم حفظ المستند في القضية بنجاح');
      setShowSaveModal(false);
    } catch (err) {
      setError('فشل في حفظ المستند');
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  const getInputType = (fieldType) => {
    switch (fieldType) {
      case 'date': return 'date';
      case 'number': return 'number';
      case 'money': return 'number';
      case 'area': return 'number';
      default: return 'text';
    }
  };

  const renderCategorySelection = () => (
    <Card className="shadow-lg border-0 mb-4">
      <Card.Header className="text-white text-center py-3" style={{ background: 'linear-gradient(90deg, #1a2980 0%, #26d0ce 100%)' }}>
        <h4 className="mb-0">
          <FaFolder className="me-2" />
          اختر تصنيف القالب
        </h4>
      </Card.Header>
      <Card.Body className="p-4">
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-3">جاري تحميل التصنيفات...</p>
          </div>
        ) : categories.length === 0 ? (
          <Alert variant="info" className="text-center">
            لا توجد تصنيفات متاحة. يرجى التواصل مع المسؤول لإضافة قوالب.
          </Alert>
        ) : (
          <Row>
            {categories.map(category => (
              <Col md={4} key={category.categoryId} className="mb-3">
                <Card 
                  className="h-100 cursor-pointer hover-shadow"
                  style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                  onClick={() => fetchTemplatesByCategory(category.categoryId)}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <Card.Body className="text-center py-4">
                    <FaFolder className="text-primary mb-3" size={40} />
                    <h5>{category.categoryName}</h5>
                    <small className="text-muted">
                      {category.templateCount || 0} قالب
                    </small>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Card.Body>
    </Card>
  );

  const renderTemplateSelection = () => (
    <Card className="shadow-lg border-0 mb-4">
      <Card.Header className="text-white py-3" style={{ background: 'linear-gradient(90deg, #1a2980 0%, #26d0ce 100%)' }}>
        <div className="d-flex justify-content-between align-items-center">
          <h4 className="mb-0">
            <FaFileContract className="me-2" />
            اختر القالب
          </h4>
          <Button 
            variant="outline-light" 
            size="sm"
            onClick={() => {
              setSelectedCategory(null);
              setTemplates([]);
            }}
          >
            <FaArrowRight className="me-2" />
            رجوع للتصنيفات
          </Button>
        </div>
      </Card.Header>
      <Card.Body className="p-4">
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-3">جاري تحميل القوالب...</p>
          </div>
        ) : templates.length === 0 ? (
          <Alert variant="info" className="text-center">
            لا توجد قوالب في هذا التصنيف.
          </Alert>
        ) : (
          <Row>
            {templates.map(template => (
              <Col md={4} key={template.templateId} className="mb-3">
                <Card 
                  className="h-100"
                  style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                  onClick={() => fetchTemplateDetails(template.templateId)}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <Card.Body className="text-center py-4">
                    <FaFileContract className="text-success mb-3" size={35} />
                    <h6>{template.name}</h6>
                    {template.description && (
                      <small className="text-muted">{template.description}</small>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Card.Body>
    </Card>
  );

  const renderTemplateForm = () => (
    <Card className="shadow-lg border-0">
      <Card.Header className="text-white py-3" style={{ background: 'linear-gradient(90deg, #1a2980 0%, #26d0ce 100%)' }}>
        <div className="d-flex justify-content-between align-items-center">
          <h4 className="mb-0">
            <FaFileContract className="me-2" />
            {selectedTemplate?.name}
          </h4>
          <Button 
            variant="outline-light" 
            size="sm"
            onClick={() => {
              setSelectedTemplate(null);
              setTemplateStructure(null);
              setFormData({});
              setSections({});
            }}
          >
            <FaArrowRight className="me-2" />
            رجوع للقوالب
          </Button>
        </div>
      </Card.Header>
      <Card.Body className="p-4">
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-3">جاري تحميل القالب...</p>
          </div>
        ) : templateStructure ? (
          <Form>
            {/* Single Variables */}
            {templateStructure.singleVariables && templateStructure.singleVariables.length > 0 && (
              <Card className="mb-4">
                <Card.Header className="bg-light">
                  <h5 className="mb-0">البيانات الأساسية</h5>
                </Card.Header>
                <Card.Body>
                  <Row>
                    {templateStructure.singleVariables.map((variable, idx) => (
                      <Col md={6} key={idx} className="mb-3">
                        <Form.Group>
                          <Form.Label>{variable.name}</Form.Label>
                          <Form.Control
                            type={getInputType(variable.type)}
                            value={formData[variable.name] || ''}
                            onChange={(e) => handleInputChange(variable.name, e.target.value)}
                            placeholder={`أدخل ${variable.name}`}
                            required={variable.required}
                          />
                        </Form.Group>
                      </Col>
                    ))}
                  </Row>
                </Card.Body>
              </Card>
            )}

            {/* Sections (Multi-person) */}
            {templateStructure.sections && templateStructure.sections.length > 0 && (
              <Accordion defaultActiveKey="0" className="mb-4">
                {templateStructure.sections.map((section, sectionIdx) => (
                  <Accordion.Item eventKey={String(sectionIdx)} key={sectionIdx}>
                    <Accordion.Header>
                      <strong>{section.sectionName}</strong>
                      {section.supportsMultiple && (
                        <span className="text-muted ms-2">(يدعم إضافة متعددة)</span>
                      )}
                    </Accordion.Header>
                    <Accordion.Body>
                      {(sections[section.sectionName] || [{}]).map((entry, entryIdx) => (
                        <Card key={entryIdx} className="mb-3 border">
                          <Card.Header className="bg-light d-flex justify-content-between align-items-center py-2">
                            <span>{section.sectionName} {entryIdx + 1}</span>
                            {entryIdx > 0 && (
                              <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => removeSectionEntry(section.sectionName, entryIdx)}
                              >
                                <FaTrash />
                              </Button>
                            )}
                          </Card.Header>
                          <Card.Body>
                            <Row>
                              {section.fields.map((field, fieldIdx) => (
                                <Col md={6} key={fieldIdx} className="mb-3">
                                  <Form.Group>
                                    <Form.Label>{field.name}</Form.Label>
                                    <Form.Control
                                      type={getInputType(field.type)}
                                      value={entry[field.name] || ''}
                                      onChange={(e) => handleSectionInputChange(
                                        section.sectionName,
                                        entryIdx,
                                        field.name,
                                        e.target.value
                                      )}
                                      placeholder={`أدخل ${field.name}`}
                                      required={field.required}
                                    />
                                  </Form.Group>
                                </Col>
                              ))}
                            </Row>
                          </Card.Body>
                        </Card>
                      ))}
                      
                      {section.supportsMultiple && (
                        <Button
                          variant="outline-primary"
                          onClick={() => addSectionEntry(section.sectionName, section.fields)}
                          className="mt-2"
                        >
                          <FaPlus className="me-2" />
                          إضافة {section.sectionName} آخر
                        </Button>
                      )}
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            )}

            {/* Action Buttons */}
            <div className="d-flex justify-content-center gap-3 flex-wrap mt-4">
              <Button
                variant="primary"
                size="lg"
                onClick={handleGeneratePdf}
                disabled={generating}
              >
                {generating ? <Spinner size="sm" className="me-2" /> : <FaFilePdf className="me-2" />}
                تحميل PDF
              </Button>
              
              <Button
                variant="success"
                size="lg"
                onClick={() => setShowSaveModal(true)}
                disabled={generating}
              >
                <FaSave className="me-2" />
                حفظ في قضية
              </Button>
            </div>
          </Form>
        ) : (
          <Alert variant="warning">لم يتم العثور على بنية القالب</Alert>
        )}
      </Card.Body>
    </Card>
  );

  return (
    <div className="rtl-arabic arabic-text">
      <Container className="py-4">
        {/* Header */}
        <div className="text-center mb-4">
          <Button
            variant="outline-light"
            onClick={() => navigate('/profile')}
            className="position-absolute"
            style={{ left: '20px', top: '20px' }}
          >
            <FaArrowRight className="me-2" />
            رجوع
          </Button>
          <h2 className="brand-title text-white">
            <FaFileContract className="me-3" />
            مولد العقود والمستندات
          </h2>
        </div>

        {/* Alerts */}
        {error && (
          <Alert variant="danger" dismissible onClose={() => setError('')}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert variant="success" dismissible onClose={() => setSuccess('')}>
            {success}
          </Alert>
        )}

        {/* Main Content */}
        {!selectedCategory && !selectedTemplate && renderCategorySelection()}
        {selectedCategory && !selectedTemplate && renderTemplateSelection()}
        {selectedTemplate && renderTemplateForm()}

        {/* Save to Case Modal */}
        <Modal show={showSaveModal} onHide={() => setShowSaveModal(false)} centered className="rtl-arabic">
          <Modal.Header closeButton style={{ background: 'linear-gradient(90deg, #1a2980 0%, #26d0ce 100%)', color: 'white' }}>
            <Modal.Title>
              <FaSave className="me-2" />
              حفظ المستند في قضية
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group>
              <Form.Label>اختر القضية</Form.Label>
              <Form.Select
                value={selectedCaseId}
                onChange={(e) => setSelectedCaseId(e.target.value)}
                disabled={loadingCases}
              >
                <option value="">-- اختر قضية --</option>
                {cases.map(c => (
                  <option key={c.caseId} value={c.caseId}>
                    {c.caseNumber} - {c.title}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowSaveModal(false)}>
              إلغاء
            </Button>
            <Button 
              variant="primary" 
              onClick={handleSaveToCase}
              disabled={!selectedCaseId || generating}
            >
              {generating ? <Spinner size="sm" /> : 'حفظ'}
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </div>
  );
};

export default TemplateGenerator;

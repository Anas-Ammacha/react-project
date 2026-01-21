import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Container, 
  Row, 
  Col, 
  Table, 
  Button, 
  Modal, 
  Form, 
  Badge, 
  Card, 
  Spinner,
  Alert
} from 'react-bootstrap';
import { 
  FaUserCog, 
  FaFileUpload, 
  FaEdit, 
  FaTrash, 
  FaDownload, 
  FaUserPlus, 
  FaSearch,
  FaUsers,
  FaFilePdf,
  FaFileImage,
  FaFile,
  FaFileWord,
  FaFileExcel,
  FaCloudUploadAlt,
  FaFolder,
  FaFolderPlus,
  FaFileContract,
  FaPlus,
  FaSignOutAlt
} from 'react-icons/fa';
import './Admin.css';

const Admin = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userForm, setUserForm] = useState({ 
    firstName: '', 
    lastName: '', 
    userName: '',
    email: '', 
    role: 'Lawyer', 
    password: '',
    phoneNumber: '',
    city: ''
  });
  const [savingUser, setSavingUser] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [fileSearchTerm, setFileSearchTerm] = useState('');

  const [files, setFiles] = useState([]);
  const [showFileModal, setShowFileModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [alert, setAlert] = useState({ show: false, message: '', variant: 'success' });

  // Template Management State
  const [categories, setCategories] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [categoryForm, setCategoryForm] = useState({ categoryName: '' });
  const [templateForm, setTemplateForm] = useState({ name: '', description: '', file: null, categoryId: '', newCategoryName: '' });
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [loadingTemplates, setLoadingTemplates] = useState(false);
  const [templateUploadProgress, setTemplateUploadProgress] = useState(0);
  const [useNewCategory, setUseNewCategory] = useState(true);
  const fileInputRef = React.useRef(null);
  const [uploadedTemplatePreview, setUploadedTemplatePreview] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const API_BASE_URL = 'https://localhost:7021';

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/Auth/GetAllUsers`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        await fetchUsers();

        const mockFiles = [
          { id: 1, name: 'document.pdf', size: '2.5 MB', type: 'PDF', uploadedAt: '2023-10-20', status: 'secure' },
          { id: 2, name: 'image.jpg', size: '1.2 MB', type: 'Image', uploadedAt: '2023-10-21', status: 'secure' },
        ];
        setFiles(mockFiles);

       
      } catch (error) {
        setAlert({
          show: true,
          message: 'خطأ في تحميل البيانات. يرجى المحاولة مرة أخرى.',
          variant: 'danger'
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddUser = () => {
    setEditingUser(null);
    setUserForm({ 
      firstName: '', 
      lastName: '', 
      userName: '',
      email: '', 
      role: 'Lawyer', 
      password: '',
      phoneNumber: '',
      city: ''
    });
    setShowUserModal(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setUserForm({ 
      firstName: user.name?.split(' ')[0] || '', 
      lastName: user.name?.split(' ')[1] || '', 
      userName: user.email,
      email: user.email, 
      role: user.role || 'Lawyer', 
      password: '',
      phoneNumber: user.phoneNumber || '',
      city: user.city || ''
    });
    setShowUserModal(true);
  };

  const handleSaveUser = async () => {
    // Validation
    if (!userForm.firstName || !userForm.lastName || !userForm.email || !userForm.password) {
      setAlert({ show: true, message: 'يرجى ملء جميع الحقول المطلوبة', variant: 'warning' });
      return;
    }

    setSavingUser(true);
    try {
      const token = localStorage.getItem('token');
      
      // Register user via API
      const response = await fetch(`${API_BASE_URL}/api/Auth/Register`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          firstName: userForm.firstName,
          lastName: userForm.lastName,
          userName: userForm.email, // Use email as username
          email: userForm.email,
          password: userForm.password,
          phoneNumber: userForm.phoneNumber,
          city: userForm.city,
          role: userForm.role
        })
      });

      if (response.ok) {
        const result = await response.json();
        setAlert({ show: true, message: 'تم إضافة المستخدم بنجاح! يمكنه الآن تسجيل الدخول.', variant: 'success' });
        setShowUserModal(false);
        // Refresh users list
        await fetchUsers();
      } else {
        const error = await response.json();
        setAlert({ 
          show: true, 
          message: error.Message || error.message || 'فشل في إضافة المستخدم', 
          variant: 'danger' 
        });
      }
    } catch (error) {
      console.error('Error saving user:', error);
      setAlert({ show: true, message: 'خطأ في الاتصال بالسيرفر', variant: 'danger' });
    } finally {
      setSavingUser(false);
    }
  };

  const handleDeleteUser = (userId) => {
    setUsers(users.filter(u => u.id !== userId));
    setAlert({ show: true, message: 'User deleted successfully', variant: 'success' });
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          const newFile = {
            id: files.length + 1,
            name: file.name,
            size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
            type: file.name.split('.').pop().toUpperCase(),
            uploadedAt: new Date().toISOString().split('T')[0],
            status: 'secure'
          };
          setFiles([...files, newFile]);
          setSelectedFile(null);
          setUploadProgress(0);
          setAlert({ show: true, message: 'File uploaded successfully', variant: 'success' });
        }
      }, 200);
    }
  };

  const handleDeleteFile = (fileId) => {
    setFiles(files.filter(f => f.id !== fileId));
    setAlert({ show: true, message: 'File deleted successfully', variant: 'success' });
  };

  // Template Management Functions
  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  const fetchCategories = async () => {
    setLoadingCategories(true);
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
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoadingCategories(false);
    }
  };

  const fetchTemplatesByCategory = async (categoryId) => {
    setLoadingTemplates(true);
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
      setLoadingTemplates(false);
    }
  };

  const handleCreateCategory = async () => {
    if (!categoryForm.categoryName.trim()) {
      setAlert({ show: true, message: 'اسم التصنيف مطلوب', variant: 'warning' });
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/Category`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ categoryName: categoryForm.categoryName })
      });

      if (response.ok) {
        const newCategory = await response.json();
        setCategories([...categories, newCategory]);
        setShowCategoryModal(false);
        setCategoryForm({ categoryName: '' });
        setAlert({ show: true, message: 'تم إنشاء التصنيف بنجاح', variant: 'success' });
      } else {
        const error = await response.text();
        setAlert({ show: true, message: error || 'فشل في إنشاء التصنيف', variant: 'danger' });
      }
    } catch (error) {
      console.error('Error creating category:', error);
      setAlert({ show: true, message: 'خطأ في الاتصال بالسيرفر', variant: 'danger' });
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا التصنيف؟')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/Category/${categoryId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setCategories(categories.filter(c => c.categoryId !== categoryId));
        if (selectedCategory?.categoryId === categoryId) {
          setSelectedCategory(null);
          setTemplates([]);
        }
        setAlert({ show: true, message: 'تم حذف التصنيف بنجاح', variant: 'success' });
      } else {
        setAlert({ show: true, message: 'فشل في حذف التصنيف', variant: 'danger' });
      }
    } catch (error) {
      console.error('Error deleting category:', error);
      setAlert({ show: true, message: 'خطأ في الاتصال بالسيرفر', variant: 'danger' });
    }
  };

  const handleUploadTemplate = async () => {
    if (!templateForm.name.trim() || !templateForm.file) {
      setAlert({ show: true, message: 'اسم القالب والملف مطلوبان', variant: 'warning' });
      return;
    }

    if (!selectedCategory) {
      setAlert({ show: true, message: 'يرجى اختيار تصنيف أولاً', variant: 'warning' });
      return;
    }

    try {
      setTemplateUploadProgress(10);
      const formData = new FormData();
      formData.append('Name', templateForm.name);
      formData.append('Description', templateForm.description || '');
      formData.append('CategoryId', selectedCategory.categoryId);
      formData.append('File', templateForm.file);

      const token = localStorage.getItem('token');
      
      setTemplateUploadProgress(30);
      const response = await fetch(`${API_BASE_URL}/api/Template/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      setTemplateUploadProgress(80);

      if (response.ok) {
        const newTemplate = await response.json();
        setTemplates([...templates, newTemplate]);
        setShowTemplateModal(false);
        setTemplateForm({ name: '', description: '', file: null });
        setTemplateUploadProgress(100);
        setTimeout(() => setTemplateUploadProgress(0), 500);
        setAlert({ show: true, message: 'تم رفع القالب بنجاح', variant: 'success' });
      } else {
        const error = await response.json();
        setAlert({ show: true, message: error.message || 'فشل في رفع القالب', variant: 'danger' });
        setTemplateUploadProgress(0);
      }
    } catch (error) {
      console.error('Error uploading template:', error);
      setAlert({ show: true, message: 'خطأ في رفع القالب', variant: 'danger' });
      setTemplateUploadProgress(0);
    }
  };

  const handleDeleteTemplate = async (templateId) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا القالب؟')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/Template/${templateId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setTemplates(templates.filter(t => t.templateId !== templateId));
        setAlert({ show: true, message: 'تم حذف القالب بنجاح', variant: 'success' });
      } else {
        setAlert({ show: true, message: 'فشل في حذف القالب', variant: 'danger' });
      }
    } catch (error) {
      console.error('Error deleting template:', error);
      setAlert({ show: true, message: 'خطأ في الاتصال بالسيرفر', variant: 'danger' });
    }
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    fetchTemplatesByCategory(category.categoryId);
  };

  // Handle file selection from computer
  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Set file name as template name (without extension)
      const fileName = file.name.replace(/\.[^/.]+$/, '');
      setTemplateForm({
        name: fileName,
        description: '',
        file: file,
        categoryId: '',
        newCategoryName: ''
      });
      setShowUploadModal(true);
    }
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Handle upload with category creation if needed
  const handleUploadWithCategory = async () => {
    if (!templateForm.name.trim()) {
      setAlert({ show: true, message: 'اسم القالب مطلوب', variant: 'warning' });
      return;
    }
    if (!templateForm.file) {
      setAlert({ show: true, message: 'يرجى اختيار ملف', variant: 'warning' });
      return;
    }

    setTemplateUploadProgress(10);

    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        setAlert({ show: true, message: 'يرجى تسجيل الدخول أولاً', variant: 'danger' });
        setTemplateUploadProgress(0);
        return;
      }
      
      let categoryId = templateForm.categoryId;

      // Create new category if needed
      if (useNewCategory) {
        if (!templateForm.newCategoryName.trim()) {
          setAlert({ show: true, message: 'اسم التصنيف مطلوب', variant: 'warning' });
          setTemplateUploadProgress(0);
          return;
        }

        // Create category via API
        const categoryResponse = await fetch(`${API_BASE_URL}/api/Category`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ categoryName: templateForm.newCategoryName })
        });

        if (!categoryResponse.ok) {
          const error = await categoryResponse.text();
          setAlert({ show: true, message: error || 'فشل في إنشاء التصنيف', variant: 'danger' });
          setTemplateUploadProgress(0);
          return;
        }

        const newCategory = await categoryResponse.json();
        setCategories([...categories, newCategory]);
        categoryId = newCategory.categoryId;
      } else {
        if (!categoryId) {
          setAlert({ show: true, message: 'يرجى اختيار تصنيف', variant: 'warning' });
          setTemplateUploadProgress(0);
          return;
        }
      }

      setTemplateUploadProgress(40);

      // Upload template via API - backend will process the DOCX and extract variables
      const formData = new FormData();
      formData.append('Name', templateForm.name);
      formData.append('Description', templateForm.description || '');
      formData.append('CategoryId', categoryId);
      formData.append('File', templateForm.file);

      setTemplateUploadProgress(60);

      const response = await fetch(`${API_BASE_URL}/api/Template/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      setTemplateUploadProgress(90);

      if (response.ok) {
        const newTemplate = await response.json();
        
        // Refresh templates if viewing this category
        if (selectedCategory?.categoryId === categoryId) {
          setTemplates([...templates, newTemplate]);
        }

        // Refresh categories to update template counts
        fetchCategories();

        setTemplateUploadProgress(100);
        
        // Parse and show extracted variables preview
        const variablesJson = newTemplate.variablesJson || newTemplate.VariablesJson;
        if (variablesJson) {
          try {
            const structure = JSON.parse(variablesJson);
            setUploadedTemplatePreview({
              name: newTemplate.name || newTemplate.Name,
              structure: structure
            });
            setShowPreviewModal(true);
          } catch (e) {
            console.error('Error parsing variables:', e);
          }
        }
        
        setTimeout(() => {
          setTemplateUploadProgress(0);
          setShowUploadModal(false);
          setTemplateForm({ name: '', description: '', file: null, categoryId: '', newCategoryName: '' });
          setAlert({ show: true, message: 'تم رفع القالب بنجاح - تم استخراج المتغيرات من الملف', variant: 'success' });
        }, 500);
      } else {
        const error = await response.text();
        setAlert({ show: true, message: error || 'فشل في رفع القالب', variant: 'danger' });
        setTemplateUploadProgress(0);
      }
    } catch (error) {
      console.error('Error uploading template:', error);
      setAlert({ show: true, message: 'خطأ في الاتصال بالسيرفر', variant: 'danger' });
      setTemplateUploadProgress(0);
    }
  };

  // Load categories on mount
  useEffect(() => {
    fetchCategories();
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(fileSearchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="admin-loading">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <Container fluid>
        <div className="admin-header d-flex justify-content-between align-items-center">
          <div>
            <h1 className="admin-title">
              <FaUserCog className="me-3" />
              لوحة التحكم
            </h1>
            <p className="admin-subtitle">إدارة المستخدمين والملفات وإعدادات النظام</p>
          </div>
          <Button 
            variant="outline-danger" 
            onClick={() => {
              localStorage.removeItem('isAuthenticated');
              localStorage.removeItem('userRole');
              localStorage.removeItem('token');
              localStorage.removeItem('userInfo');
              localStorage.removeItem('userEmail');
              window.location.href = '/login';
            }}
            className="btn-logout"
          >
            <FaSignOutAlt className="me-2" />
            تسجيل الخروج
          </Button>
        </div>

        {alert.show && (
          <Alert 
            variant={alert.variant} 
            className="admin-alert"
            onClose={() => setAlert({ ...alert, show: false })}
            dismissible
          >
            {alert.message}
          </Alert>
        )}

        <Row className="g-4">
          <Col xl={6} className="mb-4">
            <Card className="admin-card">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <FaUsers className="me-2" />
                  إدارة المستخدمين
                </h5>
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={handleAddUser}
                  className="btn-admin-primary"
                >
                  <FaUserPlus className="me-2" />
                  إضافة مستخدم
                </Button>
              </Card.Header>
              <Card.Body>
                <div className="search-box">
                  <FaSearch className="search-icon" />
                  <Form.Control
                    type="text"
                    placeholder="البحث عن مستخدم..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="table-responsive">
                  <Table className="table-admin">
                    <thead>
                      <tr>
                        <th>الاسم</th>
                        <th>البريد الإلكتروني</th>
                        <th>الدور</th>
                        <th>رقم الهاتف</th>
                        <th>الإجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map(user => (
                        <tr key={user.id}>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>
                            <Badge 
                              bg={user.role === 'Lawyer' || user.role === 'محامي' ? 'primary' : user.role === 'Admin' ? 'danger' : 'success'}
                              className="role-badge"
                            >
                              {user.role === 'Lawyer' ? 'محامي' : user.role === 'Admin' ? 'مدير' : user.role || 'مستخدم'}
                            </Badge>
                          </td>
                          <td style={{ direction: 'ltr' }}>{user.phoneNumber || '-'}</td>
                          <td>
                            <div className="btn-group">
                              <Button 
                                variant="outline-primary" 
                                size="sm"
                                onClick={() => handleEditUser(user)}
                              >
                                <FaEdit />
                              </Button>
                              <Button 
                                variant="outline-danger" 
                                size="sm"
                                onClick={() => handleDeleteUser(user.id)}
                              >
                                <FaTrash />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col xl={6} className="mb-4">
            <Card className="admin-card">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <FaFileUpload className="me-2" />
                  إدارة الملفات
                </h5>
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => setShowFileModal(true)}
                  className="btn-admin-primary"
                >
                  <FaCloudUploadAlt className="me-2" />
                  رفع ملف
                </Button>
              </Card.Header>
              <Card.Body>
                <div className="search-box">
                  <FaSearch className="search-icon" />
                  <Form.Control
                    type="text"
                    placeholder="البحث عن ملف..."
                    value={fileSearchTerm}
                    onChange={(e) => setFileSearchTerm(e.target.value)}
                  />
                </div>
                <div className="table-responsive">
                  <Table className="table-admin">
                    <thead>
                      <tr>
                        <th>الاسم</th>
                        <th>الحجم</th>
                        <th>النوع</th>
                        <th>التاريخ</th>
                        <th>الإجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredFiles.map(file => (
                        <tr key={file.id}>
                          <td>
                            <div className="d-flex align-items-center">
                              {getFileIcon(file.type)}
                              <span className="ms-2">{file.name}</span>
                            </div>
                          </td>
                          <td>{file.size}</td>
                          <td>
                            <Badge 
                              bg={getFileTypeBadgeColor(file.type)}
                              className="file-type-badge"
                            >
                              {file.type}
                            </Badge>
                          </td>
                          <td>{file.uploadedAt}</td>
                          <td>
                            <div className="btn-group">
                              <Button variant="outline-primary" size="sm">
                                <FaDownload />
                              </Button>
                              <Button 
                                variant="outline-danger" 
                                size="sm"
                                onClick={() => handleDeleteFile(file.id)}
                              >
                                <FaTrash />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Template Management Section */}
        <Row className="g-4 mt-2">
          <Col xl={12}>
            <Card className="admin-card">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <FaFileContract className="me-2" />
                  إدارة مولد العقود
                </h5>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept=".docx"
                  style={{ display: 'none' }}
                  onChange={handleFileSelect}
                />
                <Button 
                  variant="primary" 
                  size="sm"
                  type="button"
                  onClick={() => setShowCategoryModal(true)}
                  className="btn-admin-primary"
                >
                  <FaFolderPlus className="me-2" />
                  إضافة تصنيف 
                </Button>
              </Card.Header>
              <Card.Body>
                <Row>
                  {/* Categories List */}
                  <Col md={4}>
                    <h6 className="mb-3">
                      <FaFolder className="me-2" />
                      التصنيفات
                    </h6>
                    {loadingCategories ? (
                      <div className="text-center py-3">
                        <Spinner animation="border" size="sm" />
                      </div>
                    ) : categories.length === 0 ? (
                      <Alert variant="info" className="text-center">
                        لا توجد تصنيفات. أضف تصنيفاً جديداً.
                      </Alert>
                    ) : (
                      <div className="category-list">
                        {categories.map(category => (
                          <div 
                            key={category.categoryId}
                            className={`category-item d-flex justify-content-between align-items-center p-2 mb-2 rounded ${selectedCategory?.categoryId === category.categoryId ? 'bg-primary text-white' : 'bg-light'}`}
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleSelectCategory(category)}
                          >
                            <span>
                              <FaFolder className="me-2" />
                              {category.categoryName}
                            </span>
                            <Button
                              variant={selectedCategory?.categoryId === category.categoryId ? 'light' : 'outline-danger'}
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteCategory(category.categoryId);
                              }}
                            >
                              <FaTrash />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </Col>

                  {/* Templates List */}
                  <Col md={8}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="mb-0">
                        <FaFileWord className="me-2" />
                        القوالب {selectedCategory && `- ${selectedCategory.categoryName}`}
                      </h6>
                      {selectedCategory && (
                        <Button 
                          variant="success" 
                          size="sm"
                          onClick={() => setShowTemplateModal(true)}
                        >
                          <FaPlus className="me-2" />
                          رفع قالب
                        </Button>
                      )}
                    </div>
                    
                    {!selectedCategory ? (
                      <Alert variant="info" className="text-center">
                        اختر تصنيفاً لعرض القوالب
                      </Alert>
                    ) : loadingTemplates ? (
                      <div className="text-center py-3">
                        <Spinner animation="border" size="sm" />
                      </div>
                    ) : templates.length === 0 ? (
                      <Alert variant="warning" className="text-center">
                        لا توجد قوالب في هذا التصنيف. قم برفع قالب جديد.
                      </Alert>
                    ) : (
                      <div className="table-responsive">
                        <Table className="table-admin">
                          <thead>
                            <tr>
                              <th>اسم القالب</th>
                              <th>الوصف</th>
                              <th>تاريخ الإنشاء</th>
                              <th>الإجراءات</th>
                            </tr>
                          </thead>
                          <tbody>
                            {templates.map(template => (
                              <tr key={template.templateId}>
                                <td>
                                  <FaFileWord className="me-2 text-primary" />
                                  {template.name}
                                </td>
                                <td>{template.description || '-'}</td>
                                <td>{new Date(template.createdDate).toLocaleDateString('ar-SA')}</td>
                                <td>
                                  <Button 
                                    variant="outline-danger" 
                                    size="sm"
                                    onClick={() => handleDeleteTemplate(template.templateId)}
                                  >
                                    <FaTrash />
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </div>
                    )}
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Upload Template Modal - Opens after file selection */}
        <Modal 
          show={showUploadModal} 
          onHide={() => {
            setShowUploadModal(false);
            setTemplateForm({ name: '', description: '', file: null, categoryId: '', newCategoryName: '' });
          }} 
          centered
          size="lg"
        >
          <Modal.Header closeButton style={{ background: 'linear-gradient(90deg, #1a2980 0%, #26d0ce 100%)', color: 'white' }}>
            <Modal.Title>
              <FaFileUpload className="me-2" />
              رفع قالب Word جديد
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              {/* File Info */}
              {templateForm.file && (
                <Alert variant="info" className="d-flex align-items-center">
                  <FaFileWord className="me-2" size={24} />
                  <div>
                    <strong>الملف المحدد:</strong> {templateForm.file.name}
                    <br />
                    <small>الحجم: {(templateForm.file.size / 1024).toFixed(1)} KB</small>
                  </div>
                </Alert>
              )}

              <Form.Group className="mb-3">
                <Form.Label>اسم القالب</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="أدخل اسم القالب"
                  value={templateForm.name}
                  onChange={(e) => setTemplateForm({ ...templateForm, name: e.target.value })}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>الوصف (اختياري)</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  placeholder="أدخل وصفاً للقالب"
                  value={templateForm.description}
                  onChange={(e) => setTemplateForm({ ...templateForm, description: e.target.value })}
                />
              </Form.Group>

              {/* Category Selection */}
              <Form.Group className="mb-3">
                <Form.Label>التصنيف</Form.Label>
                <div className="d-flex gap-3 mb-2">
                  <Form.Check
                    type="radio"
                    label="إنشاء تصنيف جديد"
                    name="categoryOption"
                    checked={useNewCategory}
                    onChange={() => setUseNewCategory(true)}
                  />
                  <Form.Check
                    type="radio"
                    label="اختيار تصنيف موجود"
                    name="categoryOption"
                    checked={!useNewCategory}
                    onChange={() => setUseNewCategory(false)}
                    disabled={categories.length === 0}
                  />
                </div>

                {useNewCategory ? (
                  <Form.Control
                    type="text"
                    placeholder="أدخل اسم التصنيف الجديد"
                    value={templateForm.newCategoryName}
                    onChange={(e) => setTemplateForm({ ...templateForm, newCategoryName: e.target.value })}
                  />
                ) : (
                  <Form.Select
                    value={templateForm.categoryId}
                    onChange={(e) => setTemplateForm({ ...templateForm, categoryId: e.target.value })}
                  >
                    <option value="">-- اختر تصنيف --</option>
                    {categories.map(cat => (
                      <option key={cat.categoryId} value={cat.categoryId}>
                        {cat.categoryName}
                      </option>
                    ))}
                  </Form.Select>
                )}
              </Form.Group>

              {templateUploadProgress > 0 && (
                <div className="progress mb-3">
                  <div 
                    className="progress-bar bg-success" 
                    role="progressbar" 
                    style={{ width: `${templateUploadProgress}%` }}
                  >
                    {templateUploadProgress}%
                  </div>
                </div>
              )}
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button 
              variant="secondary" 
              onClick={() => {
                setShowUploadModal(false);
                setTemplateForm({ name: '', description: '', file: null, categoryId: '', newCategoryName: '' });
              }}
            >
              إلغاء
            </Button>
            <Button 
              variant="primary" 
              onClick={handleUploadWithCategory}
              disabled={templateUploadProgress > 0 && templateUploadProgress < 100}
            >
              <FaFileUpload className="me-2" />
              رفع القالب
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Category Modal */}
        <Modal 
          show={showCategoryModal} 
          onHide={() => setShowCategoryModal(false)} 
          centered
          backdrop="static"
        >
          <Modal.Header closeButton style={{ background: 'linear-gradient(90deg, #1a2980 0%, #26d0ce 100%)', color: 'white' }}>
            <Modal.Title>
              <FaFolderPlus className="me-2" />
              إضافة تصنيف جديد
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>اسم التصنيف</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="أدخل اسم التصنيف"
                  value={categoryForm.categoryName}
                  onChange={(e) => setCategoryForm({ categoryName: e.target.value })}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCategoryModal(false)}>
              إلغاء
            </Button>
            <Button variant="primary" onClick={handleCreateCategory}>
              إنشاء التصنيف
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Template Upload Modal */}
        <Modal show={showTemplateModal} onHide={() => setShowTemplateModal(false)} centered>
          <Modal.Header closeButton style={{ background: 'linear-gradient(90deg, #1a2980 0%, #26d0ce 100%)', color: 'white' }}>
            <Modal.Title>
              <FaFileUpload className="me-2" />
              رفع قالب Word
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>اسم القالب</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="أدخل اسم القالب"
                  value={templateForm.name}
                  onChange={(e) => setTemplateForm({ ...templateForm, name: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>الوصف (اختياري)</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  placeholder="أدخل وصفاً للقالب"
                  value={templateForm.description}
                  onChange={(e) => setTemplateForm({ ...templateForm, description: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>ملف القالب (DOCX)</Form.Label>
                <Form.Control
                  type="file"
                  accept=".docx"
                  onChange={(e) => setTemplateForm({ ...templateForm, file: e.target.files[0] })}
                />
                <Form.Text className="text-muted">
                  يجب أن يكون الملف بصيغة Word (.docx)
                </Form.Text>
              </Form.Group>
              {templateUploadProgress > 0 && (
                <div className="progress mb-3">
                  <div 
                    className="progress-bar bg-success" 
                    role="progressbar" 
                    style={{ width: `${templateUploadProgress}%` }}
                  >
                    {templateUploadProgress}%
                  </div>
                </div>
              )}
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowTemplateModal(false)}>
              إلغاء
            </Button>
            <Button 
              variant="primary" 
              onClick={handleUploadTemplate}
              disabled={templateUploadProgress > 0 && templateUploadProgress < 100}
            >
              رفع القالب
            </Button>
          </Modal.Footer>
        </Modal>

        <Modal show={showUserModal} onHide={() => setShowUserModal(false)} size="lg" centered dir="rtl">
          <Modal.Header closeButton style={{ background: 'linear-gradient(90deg, #1a2980 0%, #26d0ce 100%)', color: 'white' }}>
            <Modal.Title>
              <FaUserPlus className="me-2" />
              {editingUser ? 'تعديل بيانات المستخدم' : 'إضافة مستخدم جديد'}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>الاسم الأول *</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="أدخل الاسم الأول"
                      value={userForm.firstName}
                      onChange={(e) => setUserForm({ ...userForm, firstName: e.target.value })}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>الاسم الأخير *</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="أدخل الاسم الأخير"
                      value={userForm.lastName}
                      onChange={(e) => setUserForm({ ...userForm, lastName: e.target.value })}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>البريد الإلكتروني *</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="example@email.com"
                      value={userForm.email}
                      onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                      style={{ direction: 'ltr' }}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>رقم الهاتف</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="05xxxxxxxx"
                      value={userForm.phoneNumber}
                      onChange={(e) => setUserForm({ ...userForm, phoneNumber: e.target.value })}
                      style={{ direction: 'ltr' }}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>المدينة</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="أدخل المدينة"
                      value={userForm.city}
                      onChange={(e) => setUserForm({ ...userForm, city: e.target.value })}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>نوع المستخدم *</Form.Label>
                    <Form.Select
                      value={userForm.role}
                      onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                    >
                      <option value="Lawyer">محامي</option>
                      <option value="Admin">مدير النظام</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              {!editingUser && (
                <Row className="mb-3">
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label>كلمة المرور *</Form.Label>
                      <Form.Control
                        type="password"
                        placeholder="أدخل كلمة المرور (6 أحرف على الأقل)"
                        value={userForm.password}
                        onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                        style={{ direction: 'ltr' }}
                        required
                      />
                      <Form.Text className="text-muted">
                        كلمة المرور يجب أن تكون 6 أحرف على الأقل
                      </Form.Text>
                    </Form.Group>
                  </Col>
                </Row>
              )}
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowUserModal(false)}>
              إلغاء
            </Button>
            <Button 
              variant="primary" 
              onClick={handleSaveUser}
              disabled={savingUser}
            >
              {savingUser ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  جاري الحفظ...
                </>
              ) : (
                <>
                  <FaUserPlus className="me-2" />
                  حفظ المستخدم
                </>
              )}
            </Button>
          </Modal.Footer>
        </Modal>

        <Modal show={showFileModal} onHide={() => setShowFileModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Upload File</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Choose File</Form.Label>
              <Form.Control
                type="file"
                onChange={handleFileUpload}
              />
            </Form.Group>
            {uploadProgress > 0 && (
              <div className="progress">
                <div 
                  className="progress-bar" 
                  role="progressbar" 
                  style={{ width: `${uploadProgress}%` }}
                >
                  {uploadProgress}%
                </div>
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowFileModal(false)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Preview Modal for Extracted Variables */}
        <Modal show={showPreviewModal} onHide={() => setShowPreviewModal(false)} size="lg" dir="rtl">
          <Modal.Header closeButton className="bg-success text-white">
            <Modal.Title>
              <FaFileContract className="me-2" />
              تم استخراج المتغيرات بنجاح
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {uploadedTemplatePreview && (
              <div>
                <h5 className="mb-3">القالب: {uploadedTemplatePreview.name}</h5>
                
                {/* Single Variables */}
                {(uploadedTemplatePreview.structure.singleVariables || uploadedTemplatePreview.structure.SingleVariables || []).length > 0 && (
                  <Card className="mb-3">
                    <Card.Header className="bg-primary text-white">
                      <strong>المتغيرات الأساسية</strong>
                    </Card.Header>
                    <Card.Body>
                      <ul className="list-unstyled mb-0">
                        {(uploadedTemplatePreview.structure.singleVariables || uploadedTemplatePreview.structure.SingleVariables || []).map((v, idx) => (
                          <li key={idx} className="mb-2">
                            <Badge bg="info" className="me-2">{v.type || v.Type || 'text'}</Badge>
                            <strong>{v.name || v.Name}</strong>
                            {(v.required || v.Required) && <Badge bg="danger" className="ms-2">مطلوب</Badge>}
                          </li>
                        ))}
                      </ul>
                    </Card.Body>
                  </Card>
                )}

                {/* Sections */}
                {(uploadedTemplatePreview.structure.sections || uploadedTemplatePreview.structure.Sections || []).length > 0 && (
                  <Card>
                    <Card.Header className="bg-warning">
                      <strong>الأقسام (تدعم إضافات متعددة)</strong>
                    </Card.Header>
                    <Card.Body>
                      {(uploadedTemplatePreview.structure.sections || uploadedTemplatePreview.structure.Sections || []).map((section, sIdx) => (
                        <div key={sIdx} className="mb-3 p-3 border rounded">
                          <h6 className="text-primary">{section.sectionName || section.SectionName}</h6>
                          <ul className="list-unstyled mb-0 ms-3">
                            {(section.fields || section.Fields || []).map((f, fIdx) => (
                              <li key={fIdx} className="mb-1">
                                <Badge bg="secondary" className="me-2">{f.type || f.Type || 'text'}</Badge>
                                {f.name || f.Name}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </Card.Body>
                  </Card>
                )}

                {(uploadedTemplatePreview.structure.singleVariables || uploadedTemplatePreview.structure.SingleVariables || []).length === 0 && 
                 (uploadedTemplatePreview.structure.sections || uploadedTemplatePreview.structure.Sections || []).length === 0 && (
                  <Alert variant="warning">
                    لم يتم العثور على متغيرات في هذا القالب. تأكد من استخدام الصيغة الصحيحة: {`} اسم المتغير {`} أو [اسم المتغير]
                  </Alert>
                )}
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="success" onClick={() => setShowPreviewModal(false)}>
              تم
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </div>
  );
};

const getFileIcon = (type) => {
  switch (type.toLowerCase()) {
    case 'pdf':
      return <FaFilePdf className="text-danger" />;
    case 'jpg':
    case 'png':
    case 'gif':
    case 'image':
      return <FaFileImage className="text-success" />;
    case 'doc':
    case 'docx':
      return <FaFileWord className="text-primary" />;
    case 'xls':
    case 'xlsx':
      return <FaFileExcel className="text-success" />;
    default:
      return <FaFile className="text-secondary" />;
  }
};

const getFileTypeBadgeColor = (type) => {
  switch (type.toLowerCase()) {
    case 'pdf':
      return 'danger';
    case 'jpg':
    case 'png':
    case 'gif':
    case 'image':
      return 'success';
    case 'doc':
    case 'docx':
      return 'primary';
    case 'xls':
    case 'xlsx':
      return 'info';
    default:
      return 'secondary';
  }
};

export default Admin;

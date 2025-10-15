// Arabic translations for LegalPro application
// Complete translation mappings for all text content

export const arabicTranslations = {
  // App branding
  appName: 'محترف القانون',
  tagline: 'إدارة محترفة للقضايا القانونية',
  
  // Navigation
  nav: {
    logout: 'تسجيل الخروج',
    backToProfile: 'العودة للملف الشخصي',
    profile: 'الملف الشخصي'
  },
  
  // Login Page
  login: {
    welcomeBack: 'مرحباً بعودتك',
    joinLegalPro: 'انضم لمحترف القانون',
    signInMessage: 'سجل دخولك لإدارة قضاياك',
    createAccountMessage: 'أنشئ حسابك المهني',
    fullName: 'الاسم الكامل',
    fullNamePlaceholder: 'أدخل اسمك الكامل',
    emailAddress: 'عنوان البريد الإلكتروني',
    emailPlaceholder: 'أدخل بريدك الإلكتروني',
    barNumber: 'رقم نقابة المحامين',
    barNumberPlaceholder: 'رقم التسجيل في النقابة',
    lawFirm: 'مكتب المحاماة',
    firmPlaceholder: 'اسم مكتب المحاماة (اختياري)',
    password: 'كلمة المرور',
    passwordPlaceholder: 'أدخل كلمة المرور',
    confirmPassword: 'تأكيد كلمة المرور',
    confirmPasswordPlaceholder: 'أكد كلمة المرور',
    signIn: 'تسجيل الدخول',
    createAccount: 'إنشاء حساب',
    noAccount: 'ليس لديك حساب؟',
    hasAccount: 'لديك حساب بالفعل؟',
    createNewAccount: 'إنشاء حساب جديد',
    signInInstead: 'تسجيل الدخول بدلاً من ذلك',
    secureMessage: 'آمن • مهني • موثوق من قبل المهنيين القانونيين',
    fillRequiredFields: 'يرجى ملء جميع الحقول المطلوبة',
    passwordsNoMatch: 'كلمات المرور غير متطابقة',
    invalidEmail: 'يرجى إدخال عنوان بريد إلكتروني صحيح'
  },
  
  // Lawyer Profile
  profile: {
    licensedAttorney: 'محامي مرخص',
    totalCases: 'إجمالي القضايا',
    satisfiedClients: 'العملاء الراضون',
    barNumber: 'رقم النقابة:',
    email: 'البريد الإلكتروني:',
    phone: 'الهاتف:',
    experience: 'الخبرة:',
    specialization: 'التخصص:',
    clientManagement: 'إدارة العملاء',
    manageTrackClients: 'إدارة ومتابعة قضايا عملائك',
    addNewClient: 'إضافة عميل جديد',
    clientId: 'رقم العميل',
    clientName: 'اسم العميل',
    caseType: 'نوع القضية',
    status: 'الحالة',
    dateAdded: 'تاريخ الإضافة',
    actions: 'الإجراءات',
    viewDetails: 'عرض التفاصيل',
    editClient: 'تعديل العميل',
    deleteClient: 'حذف العميل',
    showingClients: 'عرض {count} عملاء • إجمالي القضايا النشطة:',
    confirmLogout: 'تأكيد تسجيل الخروج',
    logoutConfirmMessage: 'هل أنت متأكد من أنك تريد تسجيل الخروج من حسابك؟',
    cancel: 'إلغاء'
  },
  
  // Add Client
  addClient: {
    title: 'إضافة عميل جديد',
    subtitle: 'أدخل معلومات العميل وتفاصيل القضية',
    personalInfo: 'المعلومات الشخصية',
    firstName: 'الاسم الأول',
    firstNamePlaceholder: 'أدخل الاسم الأول',
    lastName: 'اسم العائلة',
    lastNamePlaceholder: 'أدخل اسم العائلة',
    emailAddress: 'عنوان البريد الإلكتروني',
    emailPlaceholder: 'أدخل عنوان البريد الإلكتروني',
    phoneNumber: 'رقم الهاتف',
    phonePlaceholder: 'أدخل رقم الهاتف',
    
    addressInfo: 'معلومات العنوان',
    streetAddress: 'عنوان الشارع',
    addressPlaceholder: 'أدخل عنوان الشارع',
    city: 'المدينة',
    cityPlaceholder: 'أدخل اسم المدينة',
    state: 'المحافظة',
    statePlaceholder: 'أدخل المحافظة',
    zipCode: 'الرمز البريدي',
    zipPlaceholder: 'أدخل الرمز البريدي',
    
    caseInfo: 'معلومات القضية',
    caseType: 'نوع القضية',
    selectCaseType: 'اختر نوع القضية',
    priorityLevel: 'مستوى الأولوية',
    lowPriority: 'أولوية منخفضة',
    mediumPriority: 'أولوية متوسطة',
    highPriority: 'أولوية عالية',
    urgent: 'عاجل',
    caseDescription: 'وصف القضية',
    caseDescriptionPlaceholder: 'قدم وصفاً مفصلاً للقضية...',
    
    additionalInfo: 'معلومات إضافية',
    referralSource: 'مصدر الإحالة',
    referralPlaceholder: 'كيف وجدونا؟',
    emergencyContact: 'جهة اتصال الطوارئ',
    emergencyContactPlaceholder: 'اسم جهة اتصال الطوارئ',
    emergencyPhone: 'هاتف الطوارئ',
    emergencyPhonePlaceholder: 'هاتف جهة اتصال الطوارئ',
    additionalNotes: 'ملاحظات إضافية',
    notesPlaceholder: 'أي ملاحظات إضافية أو تعليمات خاصة...',
    
    resetForm: 'إعادة تعيين النموذج',
    addClient: 'إضافة العميل',
    cancel: 'إلغاء',
    
    // Validation messages
    fillRequiredFields: 'يرجى ملء جميع الحقول المطلوبة: {fields}',
    invalidEmail: 'يرجى إدخال عنوان بريد إلكتروني صحيح',
    clientAddedSuccess: 'تم إضافة العميل {name} بنجاح برقم العميل: {id}'
  },
  
  // Case Types (Arabic translations)
  caseTypes: {
    'Corporate Law': 'قانون الشركات',
    'Family Law': 'قانون الأسرة',
    'Criminal Defense': 'الدفاع الجنائي',
    'Real Estate': 'العقارات',
    'Personal Injury': 'الإصابات الشخصية',
    'Employment Law': 'قانون العمل',
    'Immigration': 'الهجرة',
    'Bankruptcy': 'الإفلاس',
    'Intellectual Property': 'الملكية الفكرية',
    'Tax Law': 'قانون الضرائب'
  },
  
  // Status translations
  statuses: {
    'Active': 'نشط',
    'Pending': 'قيد الانتظار',
    'Completed': 'مكتمل'
  },
  
  // Required field indicator
  required: '*',
  
  // Dashboard
  dashboard: {
    title: 'لوحة التحكم',
    calendar: 'التقويم',
    latestIssues: 'أحدث القضايا المضافة',
    latestClients: 'أحدث العملاء المضافين',
    viewAll: 'عرض الكل',
    
    // Calendar page
    calendarTitle: 'تقويم الجلسات',
    today: 'اليوم',
    
    // Calendar table columns
    court: 'المحكمة',
    baseNumber: 'رقم الأساس',
    previousSession: 'الجلسة السابقة',
    client: 'الموكل',
    opponent: 'الخصم',
    postponementReason: 'سبب التأجيل',
    nextSession: 'الجلسة القادمة'
  },

  // Common labels
  common: {
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    address: 'العنوان',
    description: 'الوصف',
    notes: 'الملاحظات',
    save: 'حفظ',
    delete: 'حذف',
    edit: 'تعديل',
    view: 'عرض',
    back: 'رجوع',
    next: 'التالي',
    previous: 'السابق',
    submit: 'إرسال',
    close: 'إغلاق',
    confirm: 'تأكيد',
    loading: 'جاري التحميل...'
  }
};

export default arabicTranslations;

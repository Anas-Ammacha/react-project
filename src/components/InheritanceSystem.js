import React, { useState } from 'react';
import { Container, Card, Button, Navbar, Spinner } from 'react-bootstrap';
import { FaBalanceScale, FaGavel, FaArrowRight, FaRedo, FaCheckCircle, FaHome } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

// ==========================================
// 1. DATA & LOGIC
// ==========================================

const questions = [
    {
        id: 'deceased_religion',
        text: "هل المتوفى مسلم؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_religion'
    },
    {
        id: 'sub_religion',
        text: "هل هو درزي أم مسيحي؟",
        options: [{ text: "درزي", value: "درزي" }, { text: "مسيحي", value: "مسيحي" }],
        next_question: 'branch_on_sub_religion'
    },
    {
        id: 'inheritance_type',
        text: "ما هو نوع التركة؟",
        options: [
            { text: "عفش/موجودات", value: "عفش" },
            { text: "مالية", value: "مالية" },
            { text: "عقارية", value: "عقارية" }
        ],
        next_question: 'branch_on_inheritance_type'
    },
    {
        id: 'consent',
        text: "هل يوجد رضا بين الأطراف؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'END'
    },
    {
        id: 'land_type',
        text: "هل هي ملك أم أميري؟",
        options: [{ text: "ملك", value: "ملك" }, { text: "أميري", value: "أميري" }],
        next_question: 'branch_on_land_type'
    },
    {
        id: 'deceased_gender',
        text: "هل المتوفى ذكر أم أنثى؟",
        options: [{ text: "ذكر", value: "ذكر" }, { text: "أنثى", value: "أنثى" }],
        next_question: 'branch_on_gender'
    },
    // --- MALE PATH ---
    {
        id: 'has_heirs',
        text: "هل يوجد من يرثه؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_has_heirs_male'
    },
    {
        id: 'has_children',
        text: "هل لديه أولاد؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_has_children_male'
    },
    {
        id: 'has_both_genders',
        text: "هل لديه ذكور و إناث؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_both_genders_male'
    },
    {
        id: 'has_males_only',
        text: "هل لديه ذكور فقط؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_males_only_male'
    },
    {
        id: 'has_multiple_females',
        text: "هل لديه عدة إناث؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_multiple_females_male'
    },
    {
        id: 'has_wife',
        text: "هل لديه زوجة؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_has_wife_male'
    },
    {
        id: 'has_siblings',
        text: "هل هو وحيد؟ (ليس لديه إخوة)",
        options: [{ text: "نعم (وحيد)", value: "نعم" }, { text: "لا (لديه إخوة)", value: "لا" }],
        next_question: 'has_father'
    },
    {
        id: 'has_father',
        text: "هل يوجد أب؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'has_mother'
    },
    {
        id: 'has_mother',
        text: "هل يوجد أم؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_after_mother_male'
    },
    // --- FEMALE PATH ---
    {
        id: 'has_heirs_female',
        text: "هل يوجد من يرثها؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_has_heirs_female'
    },
    {
        id: 'has_children_female',
        text: "هل لديها أولاد؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_has_children_female'
    },
    {
        id: 'has_both_genders_female',
        text: "هل لديها ذكور و إناث؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_both_genders_female'
    },
    {
        id: 'has_males_only_female',
        text: "هل لديها ذكور فقط؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_males_only_female'
    },
    {
        id: 'has_multiple_females_female',
        text: "هل لديها عدة إناث؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_multiple_females_female'
    },
    {
        id: 'has_husband',
        text: "هل لديها زوج؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_on_has_husband_female'
    },
    {
        id: 'has_siblings_female',
        text: "هل هي وحيدة؟ (ليس لديها إخوة)",
        options: [{ text: "نعم (وحيدة)", value: "نعم" }, { text: "لا (لديها إخوة)", value: "لا" }],
        next_question: 'has_father_female'
    },
    {
        id: 'has_father_female',
        text: "هل يوجد أب؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'has_mother_female'
    },
    {
        id: 'has_mother_female',
        text: "هل يوجد أم؟",
        options: [{ text: "نعم", value: "نعم" }, { text: "لا", value: "لا" }],
        next_question: 'branch_after_mother_female'
    }
];

const getAnswer = (answers, key) => answers[key];

const logicFunctions = {
    branch_on_religion: (ans) => (ans === 'نعم' ? 'inheritance_type' : 'sub_religion'),
    branch_on_sub_religion: (ans) => (ans === 'درزي' ? 'inheritance_type' : 'END'),
    branch_on_inheritance_type: (ans) => {
        const map = { 'عفش': 'consent', 'مالية': 'END', 'عقارية': 'land_type' };
        return map[ans] || 'END';
    },
    branch_on_land_type: (ans) => (ans === 'ملك' ? 'deceased_gender' : 'END'),
    branch_on_gender: (ans) => (ans === 'ذكر' ? 'has_heirs' : 'has_heirs_female'),

    // Male Logic
    branch_on_has_heirs_male: (ans) => (ans === 'نعم' ? 'has_children' : 'END'),
    branch_on_has_children_male: (ans) => (ans === 'نعم' ? 'has_both_genders' : 'has_wife'),
    branch_on_both_genders_male: (ans) => (ans === 'نعم' ? 'has_father' : 'has_males_only'),
    branch_on_males_only_male: (ans) => (ans === 'نعم' ? 'has_father' : 'has_multiple_females'),
    branch_on_multiple_females_male: () => 'has_father',
    branch_on_has_wife_male: (ans, allAnswers) => getAnswer(allAnswers, 'has_children') === 'نعم' ? 'END' : 'has_siblings',
    branch_after_mother_male: (ans, allAnswers) => getAnswer(allAnswers, 'has_children') === 'نعم' ? 'has_wife' : 'END',

    // Female Logic
    branch_on_has_heirs_female: (ans) => (ans === 'نعم' ? 'has_children_female' : 'END'),
    branch_on_has_children_female: (ans) => (ans === 'نعم' ? 'has_both_genders_female' : 'has_husband'),
    branch_on_both_genders_female: (ans) => (ans === 'نعم' ? 'has_father_female' : 'has_males_only_female'),
    branch_on_males_only_female: (ans) => (ans === 'نعم' ? 'has_father_female' : 'has_multiple_females_female'),
    branch_on_multiple_females_female: () => 'has_father_female',
    branch_on_has_husband_female: (ans, allAnswers) => getAnswer(allAnswers, 'has_children_female') === 'نعم' ? 'END' : 'has_siblings_female',
    branch_after_mother_female: (ans, allAnswers) => getAnswer(allAnswers, 'has_children_female') === 'has_husband' ? 'has_husband' : 'END'
};

const getNextQuestionId = (currentId, answer, allAnswers) => {
    const q = questions.find(q => q.id === currentId);
    if (!q) return 'END';
    const next = q.next_question;
    if (next === 'END') return 'END';
    if (logicFunctions[next]) return logicFunctions[next](answer, allAnswers);
    return next;
};

// ==========================================
// 2. THE REACT COMPONENT
// ==========================================

export default function InheritanceSystem() {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [history, setHistory] = useState([]);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const currentQ = questions[currentIndex];

    const handleSelect = (value) => {
        const newAnswers = { ...answers, [currentQ.id]: value };
        setAnswers(newAnswers);

        const nextId = getNextQuestionId(currentQ.id, value, newAnswers);

        if (nextId === 'END') {
            submitAnswers(newAnswers);
        } else {
            const nextIndex = questions.findIndex(q => q.id === nextId);
            if (nextIndex !== -1) {
                setHistory([...history, currentIndex]);
                setCurrentIndex(nextIndex);
            } else {
                submitAnswers(newAnswers);
            }
        }
    };

    const submitAnswers = async (finalAnswers) => {
        setLoading(true);
        try {
            const res = await fetch('http://127.0.0.1:8000/diagnose/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ answers: finalAnswers }),
            });
            if (!res.ok) throw new Error("Server Error");
            const data = await res.json();
            setResult(data);
        } catch (err) {
            setError("فشل الاتصال بالسيرفر. هل الـ Python Backend يعمل؟");
        } finally {
            setLoading(false);
        }
    };

    const goBack = () => {
        if (history.length === 0) return;
        const prevIndex = history[history.length - 1];
        setHistory(history.slice(0, -1));
        setCurrentIndex(prevIndex);
    };

    const restart = () => {
        setAnswers({});
        setHistory([]);
        setCurrentIndex(0);
        setResult(null);
        setError(null);
    };

    return (
        <div className="rtl-arabic arabic-text" style={{ 
            background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)',
            minHeight: '100vh',
            paddingTop: '80px'
        }}>
            <style>{`
                .inheritance-navbar {
                    position: fixed;
                    top: 0;
                    right: 0;
                    left: 0;
                    z-index: 1030;
                    background: linear-gradient(90deg, #1a2980 0%, #26d0ce 100%) !important;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                .glass-card {
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 20px;
                    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
                }
                .option-btn {
                    background: white;
                    border: 2px solid #e0e0e0;
                    border-radius: 12px;
                    padding: 18px 24px;
                    font-size: 16px;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    cursor: pointer;
                    text-align: right;
                }
                .option-btn:hover {
                    border-color: #26d0ce;
                    background: linear-gradient(135deg, rgba(26, 41, 128, 0.05) 0%, rgba(38, 208, 206, 0.05) 100%);
                    transform: translateX(-5px);
                    box-shadow: 0 4px 15px rgba(26, 41, 128, 0.1);
                }
                .progress-indicator {
                    background: linear-gradient(90deg, #1a2980 0%, #26d0ce 100%);
                    height: 4px;
                    border-radius: 2px;
                    transition: width 0.3s ease;
                }
                .result-card {
                    background: linear-gradient(135deg, rgba(39, 174, 96, 0.1) 0%, rgba(46, 204, 113, 0.1) 100%);
                    border-right: 4px solid #27ae60;
                    border-radius: 12px;
                    padding: 20px;
                    margin-bottom: 15px;
                }
                .gradient-text {
                    background: linear-gradient(45deg, #1a2980, #26d0ce);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .question-number {
                    background: linear-gradient(45deg, #1a2980, #26d0ce);
                    color: white;
                    padding: 5px 15px;
                    border-radius: 20px;
                    font-size: 14px;
                }
            `}</style>

            <Navbar className="inheritance-navbar" expand="lg">
                <Container>
                    <Navbar.Brand className="d-flex align-items-center text-white">
                        <FaBalanceScale className="me-2 fs-3" />
                        <span className="fw-bold">نظام المواريث الشرعي</span>
                    </Navbar.Brand>
                    <Button 
                        variant="outline-light" 
                        size="sm"
                        className="d-flex align-items-center"
                        onClick={() => navigate('/profile')}
                    >
                        <FaHome className="me-1" />
                        <span>الرئيسية</span>
                    </Button>
                </Container>
            </Navbar>

            <Container className="py-4">
                <div className="d-flex justify-content-center">
                    <Card className="glass-card border-0" style={{ maxWidth: '650px', width: '100%' }}>
                        <Card.Body className="p-4 p-md-5">
                            {loading ? (
                                <div className="text-center py-5">
                                    <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
                                    <h4 className="mt-4 gradient-text">جاري حساب الأنصبة الشرعية...</h4>
                                    <p className="text-muted">يرجى الانتظار</p>
                                </div>
                            ) : result ? (
                                <div>
                                    <div className="text-center mb-4">
                                        <div style={{ 
                                            width: '80px', 
                                            height: '80px', 
                                            background: 'linear-gradient(45deg, #27ae60, #2ecc71)',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            margin: '0 auto 20px'
                                        }}>
                                            <FaCheckCircle className="text-white" size={40} />
                                        </div>
                                        <h3 className="fw-bold" style={{ color: '#27ae60' }}>النتيجة الشرعية</h3>
                                        <p className="text-muted">تم حساب الأنصبة بنجاح</p>
                                    </div>
                                    
                                    {result.diagnosis.map((text, i) => (
                                        <div key={i} className="result-card">
                                            <p className="mb-0 fw-medium" style={{ fontSize: '16px', lineHeight: '1.8' }}>{text}</p>
                                        </div>
                                    ))}
                                    
                                    <div className="d-flex gap-3 mt-4 justify-content-center">
                                        <Button 
                                            variant="primary"
                                            className="d-flex align-items-center px-4 py-2"
                                            onClick={restart}
                                            style={{ background: 'linear-gradient(45deg, #1a2980, #26d0ce)', border: 'none' }}
                                        >
                                            <FaRedo className="me-2" />
                                            حساب جديد
                                        </Button>
                                        <Button 
                                            variant="outline-secondary"
                                            className="d-flex align-items-center px-4 py-2"
                                            onClick={() => navigate('/profile')}
                                        >
                                            <FaHome className="me-2" />
                                            الرئيسية
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <div className="text-center mb-4">
                                        <div style={{ 
                                            width: '70px', 
                                            height: '70px', 
                                            background: 'linear-gradient(45deg, #1a2980, #26d0ce)',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            margin: '0 auto 15px'
                                        }}>
                                            <FaGavel className="text-white" size={30} />
                                        </div>
                                        <h4 className="fw-bold gradient-text mb-1">نظام المواريث</h4>
                                        <p className="text-muted small mb-0">أجب على الأسئلة لحساب الأنصبة الشرعية</p>
                                    </div>

                                    <div className="mb-3">
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <span className="question-number">سؤال {currentIndex + 1}</span>
                                            <span className="text-muted small">{Math.round(((currentIndex + 1) / questions.length) * 100)}%</span>
                                        </div>
                                        <div style={{ background: '#e9ecef', borderRadius: '4px', height: '4px' }}>
                                            <div 
                                                className="progress-indicator" 
                                                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                                            />
                                        </div>
                                    </div>

                                    {error && (
                                        <div className="alert alert-danger text-center mb-4" role="alert">
                                            {error}
                                        </div>
                                    )}

                                    <div className="mb-4 p-4" style={{ 
                                        background: 'linear-gradient(135deg, rgba(26, 41, 128, 0.05) 0%, rgba(38, 208, 206, 0.05) 100%)',
                                        borderRadius: '15px'
                                    }}>
                                        <h5 className="fw-bold mb-0" style={{ color: '#2c3e50', fontSize: '20px' }}>
                                            {currentQ.text}
                                        </h5>
                                    </div>

                                    <div className="d-grid gap-3">
                                        {currentQ.options.map((opt, i) => (
                                            <button
                                                key={i}
                                                onClick={() => handleSelect(opt.value)}
                                                className="option-btn"
                                            >
                                                {opt.text}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
                                        <Button 
                                            variant="link"
                                            className="text-muted d-flex align-items-center p-0"
                                            onClick={goBack}
                                            disabled={history.length === 0}
                                            style={{ opacity: history.length ? 1 : 0.4 }}
                                        >
                                            <FaArrowRight className="me-1" />
                                            رجوع
                                        </Button>
                                        <Button 
                                            variant="link"
                                            className="text-muted d-flex align-items-center p-0"
                                            onClick={restart}
                                        >
                                            <FaRedo className="me-1" />
                                            البدء من جديد
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </div>
            </Container>
        </div>
    );
}

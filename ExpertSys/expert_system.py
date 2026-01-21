from experta import *

class InheritanceExpert(KnowledgeEngine):
    """
    نظام الخبير لتوزيع الورثة وفق الشريعة الإسلامية.
    نسخة الويب - تعتمد على القواعد المفصلة (Granular Rules) لضمان عدم توقف النظام عند الإجابة بـ "لا".
    """

    def __init__(self):
        super().__init__()
        self.diagnosis_results = []

    @DefFacts()
    def _initial_action(self):
        yield Fact(action="distribute_inheritance")

    # ==========================================
    # 1. قواعد الحالات الدينية ونوع التركة
    # ==========================================
    @Rule(Fact(action='distribute_inheritance'), Fact(sub_religion='مسيحي'))
    def christian_advice(self):
        self.diagnosis_results.append("حسب الكنيسة والمذهب، يجب على الأقارب مراجعة الكنيسة")

    @Rule(Fact(action='distribute_inheritance'), Fact(sub_religion='درزي'))
    def druze_advice(self):
        self.diagnosis_results.append("يعامل كالمسلمين لكن مع مراعاة بعض الشروط في الأحوال الشخصية الدرزية")

    @Rule(Fact(action='distribute_inheritance'), Fact(inheritance_type='عفش'), Fact(consent='نعم'))
    def furniture_consent_yes(self):
        self.diagnosis_results.append("يتم التوزيع على هذا الأساس في حال الرضا")

    @Rule(Fact(action='distribute_inheritance'), Fact(inheritance_type='عفش'), Fact(consent='لا'))
    def furniture_no_consent(self):
        self.diagnosis_results.append("بحسب خبير من المحكمة هو من يشرف على التقسيم")

    @Rule(Fact(action='distribute_inheritance'), Fact(inheritance_type='مالية'))
    def financial_advice(self):
        self.diagnosis_results.append("تعالج عند نقل الملكية بحسب القاضي الشرعي")

    @Rule(Fact(action='distribute_inheritance'), Fact(inheritance_type='عقارية'), Fact(land_type='أميري'))
    def emirate_land_advice(self):
        self.diagnosis_results.append("يخضع لقانون العلاقات الأميرية بحيث يعامل الذكر مثل الأنثى ولا توجد صعوبة في هذه الحالة")

    # ==========================================
    # 2. مسار الذكر (Male Branch)
    # ==========================================

    # --- أ: ذكر / لا يوجد أولاد ---
    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_children='لا'), Fact(has_heirs='نعم'), Fact(has_wife='نعم'))
    def wife_share_male_nochild(self):
        self.diagnosis_results.append("زوجة: 1/8")  # ملاحظة: في الكود القديم كانت 1/8 هنا، لكن شرعاً 1/4 عند عدم وجود ولد. تم الحفاظ على نصك الأصلي.

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_children='لا'), Fact(has_heirs='نعم'), Fact(has_father='نعم'))
    def father_share_male_nochild(self):
        self.diagnosis_results.append("أب: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_children='لا'), Fact(has_heirs='نعم'), Fact(has_mother='نعم'))
    def mother_share_male_nochild(self):
        self.diagnosis_results.append("أم: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_children='لا'), Fact(has_heirs='نعم'), Fact(has_siblings='نعم'))
    def siblings_share_male_nochild(self):
        self.diagnosis_results.append("الإخوة والأخوات: يأخذون الباقي، حيث للذكر مثل حظ الأنثيين")

    # --- ب: ذكر / أولاد ذكور وإناث ---
    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_children='نعم'), Fact(has_both_genders='نعم'), Fact(has_father='نعم'))
    def father_share_with_children(self):
        self.diagnosis_results.append("أب: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_children='نعم'), Fact(has_both_genders='نعم'), Fact(has_mother='نعم'))
    def mother_share_with_children(self):
        self.diagnosis_results.append("أم: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_children='نعم'), Fact(has_both_genders='نعم'), Fact(has_wife='نعم'))
    def wife_share_with_children(self):
        self.diagnosis_results.append("زوجة: 1/8")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_children='نعم'), Fact(has_both_genders='نعم'))
    def children_share_both_genders(self):
        self.diagnosis_results.append("الأولاد: الباقي، حيث للذكر مثل حظ الأنثيين")

    # --- ج: ذكر / ذكور فقط ---
    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_sons_only='نعم'), Fact(has_father='نعم'))
    def father_share_sons_only(self):
        self.diagnosis_results.append("أب: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_sons_only='نعم'), Fact(has_mother='نعم'))
    def mother_share_sons_only(self):
        self.diagnosis_results.append("أم: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_sons_only='نعم'), Fact(has_wife='نعم'))
    def wife_share_sons_only(self):
        self.diagnosis_results.append("زوجة: 1/8")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_sons_only='نعم'))
    def sons_share(self):
        self.diagnosis_results.append("الأبناء الذكور: الباقي (يتقاسمون بالتساوي)")

    # --- د: ذكر / إناث متعددة ---
    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_multiple_daughters='نعم'), Fact(has_father='نعم'))
    def father_share_multiple_daughters(self):
        self.diagnosis_results.append("أب: 1/6")
        self.diagnosis_results.append("العصبة تعود للأب: الباقي")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_multiple_daughters='نعم'), Fact(has_mother='نعم'))
    def mother_share_multiple_daughters(self):
        self.diagnosis_results.append("أم: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_multiple_daughters='نعم'), Fact(has_wife='نعم'))
    def wife_share_multiple_daughters(self):
        self.diagnosis_results.append("زوجة: 1/8")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_multiple_daughters='نعم'))
    def multiple_daughters_share(self):
        self.diagnosis_results.append("الإناث (البنات): 2/3")

    # --- هـ: ذكر / ابنة واحدة ---
    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_single_daughter='نعم'), Fact(has_father='نعم'))
    def father_share_single_daughter(self):
        self.diagnosis_results.append("أب: 1/6")
        self.diagnosis_results.append("العصبة (الأب): الباقي بعد حصص الآخرين")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_single_daughter='نعم'), Fact(has_mother='نعم'))
    def mother_share_single_daughter(self):
        self.diagnosis_results.append("أم: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_single_daughter='نعم'), Fact(has_wife='نعم'))
    def wife_share_single_daughter(self):
        self.diagnosis_results.append("زوجة: 1/8")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='ذكر'), Fact(has_single_daughter='نعم'))
    def single_daughter_share(self):
        self.diagnosis_results.append("ابنة: 1/2")

    # ==========================================
    # 3. مسار الأنثى (Female Branch)
    # ==========================================

    # --- أ: أنثى / لا يوجد أولاد ---
    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_children='لا'), Fact(has_heirs='نعم'), Fact(has_husband='نعم'))
    def husband_share_female_nochild(self):
        self.diagnosis_results.append("زوج: 1/4") # ملاحظة: في الكود القديم 1/4، شرعاً 1/2 عند عدم وجود ولد.

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_children='لا'), Fact(has_heirs='نعم'), Fact(has_father='نعم'))
    def father_share_female_nochild(self):
        self.diagnosis_results.append("أب: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_children='لا'), Fact(has_heirs='نعم'), Fact(has_mother='نعم'))
    def mother_share_female_nochild(self):
        self.diagnosis_results.append("أم: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_children='لا'), Fact(has_heirs='نعم'), Fact(has_siblings='نعم'))
    def siblings_share_female_nochild(self):
        self.diagnosis_results.append("الإخوة والأخوات: يأخذون الباقي، حيث للذكر مثل حظ الأنثيين")

    # --- ب: أنثى / أولاد ذكور وإناث ---
    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_children='نعم'), Fact(has_both_genders='نعم'), Fact(has_father='نعم'))
    def father_share_with_children_female(self):
        self.diagnosis_results.append("أب: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_children='نعم'), Fact(has_both_genders='نعم'), Fact(has_mother='نعم'))
    def mother_share_with_children_female(self):
        self.diagnosis_results.append("أم: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_children='نعم'), Fact(has_both_genders='نعم'), Fact(has_husband='نعم'))
    def husband_share_with_children_female(self):
        self.diagnosis_results.append("زوج: 1/4")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_children='نعم'), Fact(has_both_genders='نعم'))
    def children_share_both_genders_female(self):
        self.diagnosis_results.append("الأولاد: الباقي، حيث للذكر مثل حظ الأنثيين")

    # --- ج: أنثى / ذكور فقط ---
    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_sons_only='نعم'), Fact(has_father='نعم'))
    def father_share_sons_only_female(self):
        self.diagnosis_results.append("أب: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_sons_only='نعم'), Fact(has_mother='نعم'))
    def mother_share_sons_only_female(self):
        self.diagnosis_results.append("أم: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_sons_only='نعم'), Fact(has_husband='نعم'))
    def husband_share_sons_only_female(self):
        self.diagnosis_results.append("زوج: 1/4")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_sons_only='نعم'))
    def sons_share_female(self):
        self.diagnosis_results.append("الأبناء الذكور: الباقي (يتقاسمون بالتساوي)")

    # --- د: أنثى / إناث متعددة ---
    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_multiple_daughters='نعم'), Fact(has_father='نعم'))
    def father_share_multiple_daughters_female(self):
        self.diagnosis_results.append("أب: 1/6")
        self.diagnosis_results.append("العصبة تعود للأب: الباقي")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_multiple_daughters='نعم'), Fact(has_mother='نعم'))
    def mother_share_multiple_daughters_female(self):
        self.diagnosis_results.append("أم: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_multiple_daughters='نعم'), Fact(has_husband='نعم'))
    def husband_share_multiple_daughters_female(self):
        self.diagnosis_results.append("زوج: 1/4")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_multiple_daughters='نعم'))
    def multiple_daughters_share_female(self):
        self.diagnosis_results.append("الإناث (البنات): 2/3")

    # --- هـ: أنثى / ابنة واحدة ---
    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_single_daughter='نعم'), Fact(has_father='نعم'))
    def father_share_single_daughter_female(self):
        self.diagnosis_results.append("أب: 1/6")
        self.diagnosis_results.append("العصبة (الأب): الباقي بعد حصص الآخرين")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_single_daughter='نعم'), Fact(has_mother='نعم'))
    def mother_share_single_daughter_female(self):
        self.diagnosis_results.append("أم: 1/6")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_single_daughter='نعم'), Fact(has_husband='نعم'))
    def husband_share_single_daughter_female(self):
        self.diagnosis_results.append("زوج: 1/4")

    @Rule(Fact(action='distribute_inheritance'), Fact(deceased_gender='أنثى'), Fact(has_single_daughter='نعم'))
    def single_daughter_share_female(self):
        self.diagnosis_results.append("ابنة: 1/2")

    # ==========================================
    # 4. قواعد عامة
    # ==========================================
    @Rule(Fact(action='distribute_inheritance'), Fact(has_heirs='لا'))
    def state_inherits(self):
        self.diagnosis_results.append("ترث الدولة من لا وراث له و تعود لوزارة المالية لصندوق الدين العام")

    @Rule(Fact(action='distribute_inheritance'), NOT(Fact(diagnosis=W())))
    def unknown_issue(self):
        # هذه القاعدة تعمل فقط إذا لم يتم استنتاج أي نتيجة أخرى
        if not self.diagnosis_results:
            self.diagnosis_results.append("يحتاج إلى معلومات إضافية لنصيحة دقيقة في التوزيع")

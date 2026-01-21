from experta import *

class InheritanceExpert(KnowledgeEngine):
    """
    نظام الخبير لتوزيع الورثة وفق الشريعة الإسلامية باستخدام Experta.
    """
    def __init__(self):
        super().__init__()
        self.diagnosis_results = []
   
    @DefFacts()
    def _initial_action(self):
        """الـ Fact الأولي لتشغيل عملية التوزيع."""
        yield Fact(action="distribute_inheritance")
   
    # قواعد للحالات الدينية
    @Rule(Fact(action='distribute_inheritance'),
          Fact(sub_religion='مسيحي'))
    def christian_advice(self):
        self.diagnosis_results.append("حسب الكنيسة والمذهب، يجب على الأقارب مراجعة الكنيسة")
   
    @Rule(Fact(action='distribute_inheritance'),
          Fact(sub_religion='درزي'))
    def druze_advice(self):
        self.diagnosis_results.append("يعامل كالمسلمين لكن مع مراعاة بعض الشروط في الأحوال الشخصية الدرزية")
   
    # قواعد لنوع التركة
    @Rule(Fact(action='distribute_inheritance'),
          Fact(inheritance_type='عفش'),
          Fact(consent='نعم'))
    def furniture_consent_yes(self):
        self.diagnosis_results.append("يتم التوزيع على هذا الأساس في حال الرضا")
   
    @Rule(Fact(action='distribute_inheritance'),
          Fact(inheritance_type='عفش'),
          Fact(consent='لا'))
    def furniture_no_consent(self):
        self.diagnosis_results.append("بحسب خبير من المحكمة هو من يشرف على التقسيم")
   
    @Rule(Fact(action='distribute_inheritance'),
          Fact(inheritance_type='مالية'))
    def financial_advice(self):
        self.diagnosis_results.append("تعالج عند نقل الملكية بحسب القاضي الشرعي")
   
    @Rule(Fact(action='distribute_inheritance'),
          Fact(inheritance_type='عقارية'),
          Fact(land_type='أميري'))
    def emirate_land_advice(self):
        self.diagnosis_results.append("يخضع لقانون العلاقات الأميرية بحيث يعامل الذكر مثل الأنثى ولا توجد صعوبة في هذه الحالة")
   
    # ========== مسار الذكر ==========
    # قواعد لمسار الذكر - عقار ملك - بدون أولاد
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='ذكر'),
          Fact(has_children='لا'),
          Fact(has_heirs='نعم'),
          Fact(has_wife='نعم'),
          Fact(has_father='نعم'),
          Fact(has_mother='نعم'))
    def male_no_children_all_relatives(self):
        self.diagnosis_results.append("✅ توزيع الميراث للمتوفى بدون أولاد:")
        self.diagnosis_results.append("📌 الزوجة: 1/4 (الربع) من التركة")
        self.diagnosis_results.append("📌 الأم: 1/3 (الثلث) من التركة")
        self.diagnosis_results.append("📌 الأب: الباقي تعصيباً (يرث ما تبقى)")
        self.diagnosis_results.append("📌 الإخوة: محجوبون بالأب")
   
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='ذكر'),
          Fact(has_children='لا'),
          Fact(has_heirs='نعم'),
          Fact(has_wife='نعم'),
          Fact(has_siblings='نعم'))
    def male_no_children_with_siblings(self):
        self.diagnosis_results.append("✅ توزيع الميراث للمتوفى بدون أولاد مع إخوة:")
        self.diagnosis_results.append("📌 الزوجة: 1/4 (الربع) من التركة")
        self.diagnosis_results.append("📌 الإخوة: يأخذون الباقي، حيث للذكر مثل حظ الأنثيين")
   
    # قواعد لمسار الأولاد - ذكور وإناث
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='ذكر'),
          Fact(has_children='نعم'),
          Fact(has_both_genders='نعم'),
          Fact(has_wife='نعم'),
          Fact(has_father='نعم'),
          Fact(has_mother='نعم'))
    def male_children_both_genders_all(self):
        self.diagnosis_results.append("✅ توزيع الميراث للمتوفى مع أولاد ذكور وإناث:")
        self.diagnosis_results.append("📌 الزوجة: 1/8 (الثمن) من التركة")
        self.diagnosis_results.append("📌 الأب: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 الأم: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 الأولاد: الباقي، حيث للذكر مثل حظ الأنثيين")
   
    # قواعد لمسار ذكور فقط
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='ذكر'),
          Fact(has_sons_only='نعم'),
          Fact(has_wife='نعم'),
          Fact(has_father='نعم'),
          Fact(has_mother='نعم'))
    def male_sons_only_all(self):
        self.diagnosis_results.append("✅ توزيع الميراث للمتوفى مع أبناء ذكور فقط:")
        self.diagnosis_results.append("📌 الزوجة: 1/8 (الثمن) من التركة")
        self.diagnosis_results.append("📌 الأب: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 الأم: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 الأبناء الذكور: الباقي بالتساوي")
   
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='ذكر'),
          Fact(has_no_sons='نعم'),
          Fact(has_multiple_daughters='نعم'),
          Fact(has_wife='نعم'),
          Fact(has_father='نعم'),
          Fact(has_mother='نعم'))
    def male_multiple_daughters_all(self):
        self.diagnosis_results.append("✅ توزيع الميراث للمتوفى مع بنات فقط (عدة بنات):")
        self.diagnosis_results.append("📌 الزوجة: 1/8 (الثمن) من التركة")
        self.diagnosis_results.append("📌 الأب: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 الأم: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 البنات: 2/3 (الثلثان) من التركة بينهن بالتساوي")
        self.diagnosis_results.append("📌 الأب: يرث الباقي تعصيباً بعد الفروض")
   
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='ذكر'),
          Fact(has_no_sons='نعم'),
          Fact(has_single_daughter='نعم'),
          Fact(has_wife='نعم'),
          Fact(has_father='نعم'),
          Fact(has_mother='نعم'))
    def male_single_daughter_all(self):
        self.diagnosis_results.append("✅ توزيع الميراث للمتوفى مع بنت واحدة فقط:")
        self.diagnosis_results.append("📌 الزوجة: 1/8 (الثمن) من التركة")
        self.diagnosis_results.append("📌 الأب: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 الأم: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 البنت: 1/2 (النصف) من التركة")
        self.diagnosis_results.append("📌 الأب: يرث الباقي تعصيباً بعد الفروض")
   
    # ========== مسار الأنثى ==========
    # قواعد لمسار الأنثى - عقار ملك - بدون أولاد
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='أنثى'),
          Fact(female_has_children='لا'),
          Fact(female_has_heirs='نعم'),
          Fact(has_husband='نعم'),
          Fact(female_has_father='نعم'),
          Fact(female_has_mother='نعم'))
    def female_no_children_all_relatives(self):
        self.diagnosis_results.append("✅ توزيع الميراث للمتوفاة بدون أولاد:")
        self.diagnosis_results.append("📌 الزوج: 1/2 (النصف) من التركة")
        self.diagnosis_results.append("📌 الأم: 1/3 (الثلث) من التركة")
        self.diagnosis_results.append("📌 الأب: الباقي تعصيباً (يرث ما تبقى)")
        self.diagnosis_results.append("📌 الإخوة: محجوبون بالأب")
   
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='أنثى'),
          Fact(female_has_children='لا'),
          Fact(female_has_heirs='نعم'),
          Fact(has_husband='نعم'),
          Fact(has_siblings='نعم'))
    def female_no_children_with_siblings(self):
        self.diagnosis_results.append("✅ توزيع الميراث للمتوفاة بدون أولاد مع إخوة:")
        self.diagnosis_results.append("📌 الزوج: 1/2 (النصف) من التركة")
        self.diagnosis_results.append("📌 الإخوة: يأخذون الباقي، حيث للذكر مثل حظ الأنثيين")
   
    # قواعد لمسار الأولاد - ذكور وإناث
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='أنثى'),
          Fact(female_has_children='نعم'),
          Fact(female_has_both='نعم'),
          Fact(has_husband='نعم'),
          Fact(female_has_father='نعم'),
          Fact(female_has_mother='نعم'))
    def female_children_both_genders_all(self):
        self.diagnosis_results.append("✅ توزيع الميراث للمتوفاة مع أولاد ذكور وإناث:")
        self.diagnosis_results.append("📌 الزوج: 1/4 (الربع) من التركة")
        self.diagnosis_results.append("📌 الأب: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 الأم: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 الأولاد: الباقي، حيث للذكر مثل حظ الأنثيين")
   
    # قواعد لمسار ذكور فقط
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='أنثى'),
          Fact(female_has_sons_only='نعم'),
          Fact(has_husband='نعم'),
          Fact(female_has_father='نعم'),
          Fact(female_has_mother='نعم'))
    def female_sons_only_all(self):
        self.diagnosis_results.append("✅ توزيع الميراث للمتوفاة مع أبناء ذكور فقط:")
        self.diagnosis_results.append("📌 الزوج: 1/4 (الربع) من التركة")
        self.diagnosis_results.append("📌 الأب: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 الأم: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 الأبناء الذكور: الباقي بالتساوي")
   
    # قواعد لمسار إناث متعددة
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='أنثى'),
          Fact(female_has_multiple_daughters='نعم'),
          Fact(has_husband='نعم'),
          Fact(female_has_father='نعم'),
          Fact(female_has_mother='نعم'))
    def female_multiple_daughters_all(self):
        self.diagnosis_results.append("✅ توزيع الميراث للمتوفاة مع بنات فقط (عدة بنات):")
        self.diagnosis_results.append("📌 الزوج: 1/4 (الربع) من التركة")
        self.diagnosis_results.append("📌 الأب: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 الأم: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 البنات: 2/3 (الثلثان) من التركة بينهن بالتساوي")
        self.diagnosis_results.append("📌 الأب: يرث الباقي تعصيباً بعد الفروض")
   
    # قواعد لمسار ابنة واحدة
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='أنثى'),
          Fact(female_has_single_daughter='نعم'),
          Fact(has_husband='نعم'),
          Fact(female_has_father='نعم'),
          Fact(female_has_mother='نعم'))
    def female_single_daughter_all(self):
        self.diagnosis_results.append("✅ توزيع الميراث للمتوفاة مع بنت واحدة فقط:")
        self.diagnosis_results.append("📌 الزوج: 1/4 (الربع) من التركة")
        self.diagnosis_results.append("📌 الأب: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 الأم: 1/6 (السدس) من التركة")
        self.diagnosis_results.append("📌 البنت: 1/2 (النصف) من التركة")
        self.diagnosis_results.append("📌 الأب: يرث الباقي تعصيباً بعد الفروض")
   
    # قواعد أبسط للأنثى (قواعد سقوط)
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='أنثى'),
          Fact(female_has_children='نعم'),
          Fact(has_husband='نعم'),
          Fact(female_has_father='نعم'),
          Fact(female_has_mother='نعم'))
    def female_general_with_children_all(self):
        # هذه القاعدة عامة تلاقي الحالات الشائعة
        if not self.diagnosis_results:
            self.diagnosis_results.append("✅ توزيع الميراث الإسلامي للمتوفاة:")
            self.diagnosis_results.append("📌 الزوج: 1/4 (الربع) من التركة (لوجود الولد)")
            self.diagnosis_results.append("📌 الأب: 1/6 (السدس) من التركة (لوجود الفرع الوارث)")
            self.diagnosis_results.append("📌 الأم: 1/6 (السدس) من التركة (لوجود الفرع الوارث)")
            self.diagnosis_results.append("📌 الأولاد: الباقي بعد الفروض")
   
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='أنثى'),
          Fact(female_has_children='نعم'),
          Fact(has_husband='نعم'))
    def female_with_children_husband_only(self):
        if not self.diagnosis_results:
            self.diagnosis_results.append("✅ توزيع الميراث للمتوفاة مع أولاد وزوج:")
            self.diagnosis_results.append("📌 الزوج: 1/4 (الربع) من التركة")
            self.diagnosis_results.append("📌 الأولاد: الباقي، حيث للذكر مثل حظ الأنثيين")
   
    # قواعد أبسط للذكر (قواعد سقوط)
    @Rule(Fact(action='distribute_inheritance'),
          Fact(deceased_gender='ذكر'),
          Fact(has_children='نعم'),
          Fact(has_wife='نعم'),
          Fact(has_father='نعم'),
          Fact(has_mother='نعم'))
    def male_general_with_children_all(self):
        if not self.diagnosis_results:
            self.diagnosis_results.append("✅ توزيع الميراث الإسلامي للمتوفى:")
            self.diagnosis_results.append("📌 الزوجة: 1/8 (الثمن) من التركة (لوجود الولد)")
            self.diagnosis_results.append("📌 الأب: 1/6 (السدس) من التركة (لوجود الفرع الوارث)")
            self.diagnosis_results.append("📌 الأم: 1/6 (السدس) من التركة (لوجود الفرع الوارث)")
            self.diagnosis_results.append("📌 الأولاد: الباقي بعد الفروض")
   
    # قاعدة لعدم وجود ورثة
    @Rule(Fact(action='distribute_inheritance'),
          Fact(has_heirs='لا'))
    def state_inherits(self):
        self.diagnosis_results.append("ترث الدولة من لا وراث له و تعود لوزارة المالية لصندوق الدين العام")
   
    # قاعدة افتراضية للحالات غير المطابقة
    @Rule(Fact(action='distribute_inheritance'),
          NOT(Fact(diagnosis=W())))
    def unknown_issue(self):
        if not self.diagnosis_results:
            self.diagnosis_results.append("بناءً على المعلومات المقدمة:")
            self.diagnosis_results.append("1. يرجى التأكد من صحة البيانات المدخلة")
            self.diagnosis_results.append("2. بعض الحالات تحتاج لتفصيل إضافي")
            self.diagnosis_results.append("3. يفضل استشارة مفتي أو قاضي شرعي")
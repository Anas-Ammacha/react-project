from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from experta import Fact

# Import your expert system
from expert_system import InheritanceExpert

app = FastAPI(title="Islamic Inheritance Expert System API")

# --- CORS Middleware ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Data Models ---
class InheritanceRequest(BaseModel):
    answers: Dict[str, str]

class InheritanceResponse(BaseModel):
    diagnosis: List[str]
    request_data: Dict[str, Any]

# --- API Endpoint ---
@app.post("/diagnose/", response_model=InheritanceResponse)
async def get_inheritance_distribution(request: InheritanceRequest):
    try:
        # 1. Create expert system instance
        expert = InheritanceExpert()
        expert.reset()
        
        print(f"📥 Received answers: {request.answers}")
        
        # 2. Declare all answers as Facts with proper mapping
        for fact_key, fact_value in request.answers.items():
            print(f"  Processing: {fact_key} = {fact_value}")
            
            # ===== Handle has_siblings conversion =====
            if fact_key in ['has_siblings', 'has_siblings_female']:
                # "نعم" means alone/وحيد = NO siblings
                # "لا" means not alone/ليس وحيداً = YES has siblings
                adjusted_value = 'نعم' if fact_value == 'لا' else 'لا'
                expert.declare(Fact(has_siblings=adjusted_value))
                expert.declare(Fact(**{fact_key: fact_value}))
                print(f"    → has_siblings CONVERSION: {fact_value} -> {adjusted_value}")
                continue
            
            # ===== Handle female path questions =====
            if fact_key == 'has_heirs_female':
                expert.declare(Fact(has_heirs=fact_value))
                expert.declare(Fact(female_has_heirs=fact_value))
                print(f"    → has_heirs: {fact_value}, female_has_heirs: {fact_value}")
                continue
            
            if fact_key == 'has_children_female':
                expert.declare(Fact(has_children=fact_value))
                if fact_value == 'نعم':
                    expert.declare(Fact(female_has_children='نعم'))
                else:
                    expert.declare(Fact(female_has_children='لا'))
                print(f"    → has_children: {fact_value}, female_has_children: {fact_value}")
                continue
            
            if fact_key == 'has_both_genders_female':
                expert.declare(Fact(has_both_genders=fact_value))
                if fact_value == 'نعم':
                    expert.declare(Fact(female_has_both='نعم'))
                print(f"    → has_both_genders: {fact_value}, female_has_both: {fact_value if fact_value == 'نعم' else ''}")
                continue
            
            if fact_key == 'has_males_only_female':
                if fact_value == 'نعم':
                    expert.declare(Fact(has_sons_only='نعم'))
                    expert.declare(Fact(female_has_sons_only='نعم'))
                    print(f"    → has_sons_only: نعم, female_has_sons_only: نعم")
                else:
                    expert.declare(Fact(has_no_sons='نعم'))
                    print(f"    → has_no_sons: نعم")
                continue
            
            if fact_key == 'has_multiple_females_female':
                if fact_value == 'نعم':
                    expert.declare(Fact(has_multiple_daughters='نعم'))
                    expert.declare(Fact(female_has_multiple_daughters='نعم'))
                    print(f"    → has_multiple_daughters: نعم, female_has_multiple_daughters: نعم")
                else:
                    expert.declare(Fact(has_single_daughter='نعم'))
                    expert.declare(Fact(female_has_single_daughter='نعم'))
                    print(f"    → has_single_daughter: نعم, female_has_single_daughter: نعم")
                continue
            
            if fact_key == 'has_father_female':
                expert.declare(Fact(has_father=fact_value))
                if fact_value == 'نعم':
                    expert.declare(Fact(female_has_father='نعم'))
                print(f"    → has_father: {fact_value}, female_has_father: {fact_value if fact_value == 'نعم' else ''}")
                continue
            
            if fact_key == 'has_mother_female':
                expert.declare(Fact(has_mother=fact_value))
                if fact_value == 'نعم':
                    expert.declare(Fact(female_has_mother='نعم'))
                print(f"    → has_mother: {fact_value}, female_has_mother: {fact_value if fact_value == 'نعم' else ''}")
                continue
            
            if fact_key == 'has_husband':
                expert.declare(Fact(has_husband=fact_value))
                print(f"    → has_husband: {fact_value}")
                continue
            
            # ===== Handle male path questions =====
            if fact_key == 'has_heirs':
                expert.declare(Fact(has_heirs=fact_value))
                print(f"    → has_heirs: {fact_value}")
                continue
            
            if fact_key == 'has_children':
                expert.declare(Fact(has_children=fact_value))
                print(f"    → has_children: {fact_value}")
                continue
            
            if fact_key == 'has_both_genders':
                expert.declare(Fact(has_both_genders=fact_value))
                print(f"    → has_both_genders: {fact_value}")
                continue
            
            if fact_key == 'has_males_only':
                if fact_value == 'نعم':
                    expert.declare(Fact(has_sons_only='نعم'))
                    print(f"    → has_sons_only: نعم")
                else:
                    expert.declare(Fact(has_no_sons='نعم'))
                    print(f"    → has_no_sons: نعم")
                continue
            
            if fact_key == 'has_multiple_females':
                if fact_value == 'نعم':
                    expert.declare(Fact(has_multiple_daughters='نعم'))
                    print(f"    → has_multiple_daughters: نعم")
                else:
                    expert.declare(Fact(has_single_daughter='نعم'))
                    print(f"    → has_single_daughter: نعم")
                continue
            
            if fact_key == 'has_wife':
                expert.declare(Fact(has_wife=fact_value))
                print(f"    → has_wife: {fact_value}")
                continue
            
            if fact_key == 'has_father':
                expert.declare(Fact(has_father=fact_value))
                print(f"    → has_father: {fact_value}")
                continue
            
            if fact_key == 'has_mother':
                expert.declare(Fact(has_mother=fact_value))
                print(f"    → has_mother: {fact_value}")
                continue
            
            # ===== Handle other general questions =====
            if fact_key == 'sub_religion' and fact_value == 'درزي':
                expert.declare(Fact(deceased_religion='نعم'))
                expert.declare(Fact(sub_religion='درزي'))
                print(f"    → Druze: deceased_religion=نعم, sub_religion=درزي")
                continue
            
            # Default: declare fact as-is
            if fact_key not in ['has_siblings', 'has_siblings_female']:
                expert.declare(Fact(**{fact_key: fact_value}))
                print(f"    → Direct: {fact_key} = {fact_value}")
        
        # 3. Declare gender fact
        if 'deceased_gender' in request.answers:
            gender = request.answers['deceased_gender']
            expert.declare(Fact(deceased_gender=gender))
            if gender == 'أنثى':
                expert.declare(Fact(female_deceased='نعم'))
                print(f"    → female_deceased: نعم")
            else:
                expert.declare(Fact(male_deceased='نعم'))
                print(f"    → male_deceased: نعم")
        
        # 4. Run the expert system
        print("🚀 Running expert system...")
        expert.run()
        print(f"✅ Results: {expert.diagnosis_results}")
        
        # 5. If no results, provide default Islamic advice
        if not expert.diagnosis_results or len(expert.diagnosis_results) == 0:
            print("⚠️ No results from expert system, providing default Islamic inheritance...")
            default_advice = get_islamic_inheritance(request.answers)
            expert.diagnosis_results = default_advice
        
        # 6. Return results
        return InheritanceResponse(
            diagnosis=expert.diagnosis_results,
            request_data=request.answers
        )
        
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"An error occurred: {str(e)}")

def get_islamic_inheritance(answers: Dict[str, str]) -> List[str]:
    """Provide Islamic inheritance distribution based on answers"""
    advice = []
    
    # Get gender
    gender = answers.get('deceased_gender', 'ذكر')
    
    if gender == 'أنثى':
        # FEMALE DECEASED
        has_children = answers.get('has_children_female') == 'نعم'
        has_husband = answers.get('has_husband') == 'نعم'
        has_father = answers.get('has_father_female') == 'نعم'
        has_mother = answers.get('has_mother_female') == 'نعم'
        has_both_genders = answers.get('has_both_genders_female') == 'نعم'
        has_males_only = answers.get('has_males_only_female') == 'نعم'
        has_multiple_females = answers.get('has_multiple_females_female') == 'نعم'
        
        if has_children and has_husband and has_father and has_mother:
            advice.append("✅ توزيع الميراث الإسلامي للمتوفاة:")
            
            # Husband's share
            advice.append("📌 الزوج: 1/4 (الربع) من التركة (لوجود الولد)")
            
            # Father's share
            advice.append("📌 الأب: 1/6 (السدس) من التركة (لوجود الفرع الوارث)")
            
            # Mother's share
            advice.append("📌 الأم: 1/6 (السدس) من التركة (لوجود الفرع الوارث)")
            
            # Children's share
            if has_both_genders:
                advice.append("📌 الأولاد: الباقي بعد الفروض، للذكر مثل حظ الأنثيين")
            elif has_males_only:
                advice.append("📌 الأبناء الذكور: الباقي بعد الفروض بالتساوي")
            elif has_multiple_females:
                advice.append("📌 البنات: 2/3 (الثلثان) من التركة بينهن بالتساوي")
                advice.append("📌 الأب: يرث الباقي تعصيباً بعد الفروض")
            else:  # single daughter
                advice.append("📌 البنت الواحدة: 1/2 (النصف) من التركة")
                advice.append("📌 الأب: يرث الباقي تعصيباً بعد الفروض")
            
            advice.append("\n📝 ملاحظة: هذه التوزيعات وفق المذهب الحنفي الشائع")
        
        elif not has_children and has_husband and has_father and has_mother:
            advice.append("✅ توزيع الميراث الإسلامي للمتوفاة بدون أولاد:")
            advice.append("📌 الزوج: 1/2 (النصف) من التركة")
            advice.append("📌 الأم: 1/3 (الثلث) من التركة")
            advice.append("📌 الأب: الباقي تعصيباً (يرث ما تبقى)")
            advice.append("📌 الإخوة: محجوبون بالأب")
    
    else:
        # MALE DECEASED
        has_children = answers.get('has_children') == 'نعم'
        has_wife = answers.get('has_wife') == 'نعم'
        has_father = answers.get('has_father') == 'نعم'
        has_mother = answers.get('has_mother') == 'نعم'
        has_both_genders = answers.get('has_both_genders') == 'نعم'
        has_males_only = answers.get('has_males_only') == 'نعم'
        has_multiple_females = answers.get('has_multiple_females') == 'نعم'
        
        if has_children and has_wife and has_father and has_mother:
            advice.append("✅ توزيع الميراث الإسلامي للمتوفى:")
            
            # Wife's share
            advice.append("📌 الزوجة: 1/8 (الثمن) من التركة (لوجود الولد)")
            
            # Father's share
            advice.append("📌 الأب: 1/6 (السدس) من التركة (لوجود الفرع الوارث)")
            
            # Mother's share
            advice.append("📌 الأم: 1/6 (السدس) من التركة (لوجود الفرع الوارث)")
            
            # Children's share
            if has_both_genders:
                advice.append("📌 الأولاد: الباقي بعد الفروض، للذكر مثل حظ الأنثيين")
            elif has_males_only:
                advice.append("📌 الأبناء الذكور: الباقي بعد الفروض بالتساوي")
            elif has_multiple_females:
                advice.append("📌 البنات: 2/3 (الثلثان) من التركة بينهن بالتساوي")
                advice.append("📌 الأب: يرث الباقي تعصيباً بعد الفروض")
            else:  # single daughter
                advice.append("📌 البنت الواحدة: 1/2 (النصف) من التركة")
                advice.append("📌 الأب: يرث الباقي تعصيباً بعد الفروض")
    
    # If no specific advice found
    if not advice:
        advice.append("⚠️ بناءً على المعلومات المقدمة:")
        advice.append("1. يرجى التأكد من صحة البيانات المدخلة")
        advice.append("2. بعض الحالات تحتاج لتفصيل إضافي")
        advice.append("3. يفضل استشارة مفتي أو قاضي شرعي")
        advice.append("4. قد تكون هناك وصية أو ديون تؤثر على التوزيع")
    
    return advice

@app.get("/")
async def root():
    return {"message": "Islamic Inheritance Expert System API", "status": "running"}

@app.get("/questions/")
async def get_questions():
    """Return all questions for reference"""
    questions_list = [
        {"id": "deceased_religion", "text": "هل المتوفى مسلم؟"},
        {"id": "sub_religion", "text": "هل هو درزي أم مسيحي؟"},
        {"id": "inheritance_type", "text": "ما هو نوع التركة؟"},
        {"id": "consent", "text": "هل يوجد رضا بين الأطراف؟"},
        {"id": "land_type", "text": "هل هي ملك أم أميري؟"},
        {"id": "deceased_gender", "text": "هل المتوفى ذكر أم أنثى؟"},
        {"id": "has_heirs", "text": "هل يوجد من يرثه؟"},
        {"id": "has_children", "text": "هل لديه أولاد؟"},
        {"id": "has_both_genders", "text": "هل لديه ذكور و إناث؟"},
        {"id": "has_males_only", "text": "هل لديه ذكور فقط؟"},
        {"id": "has_multiple_females", "text": "هل لديه عدة إناث؟"},
        {"id": "has_wife", "text": "هل لديه زوجة؟"},
        {"id": "has_siblings", "text": "هل هو وحيد؟ (ليس لديه إخوة)"},
        {"id": "has_father", "text": "هل يوجد أب؟"},
        {"id": "has_mother", "text": "هل يوجد أم؟"},
        {"id": "has_heirs_female", "text": "هل يوجد من يرثها؟"},
        {"id": "has_children_female", "text": "هل لديها أولاد؟"},
        {"id": "has_both_genders_female", "text": "هل لديها ذكور و إناث؟"},
        {"id": "has_males_only_female", "text": "هل لديها ذكور فقط؟"},
        {"id": "has_multiple_females_female", "text": "هل لديها عدة إناث؟"},
        {"id": "has_husband", "text": "هل لديها زوج؟"},
        {"id": "has_siblings_female", "text": "هل هي وحيدة؟ (ليس لديها إخوة)"},
        {"id": "has_father_female", "text": "هل يوجد أب؟"},
        {"id": "has_mother_female", "text": "هل يوجد أم؟"},
    ]
    return {"questions": questions_list, "count": len(questions_list)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
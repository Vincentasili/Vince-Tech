"""
SmartCourse Kenya DSS — routes/advisory.py
POST /api/advisory/ask — chatbot: KB → OpenAI → fallback
"""

import re
import uuid
import os
import random
import requests
from flask import Blueprint, request, jsonify, g
from database import get_db
from auth_utils import optional_auth

advisory_bp = Blueprint("advisory", __name__)


# ── Knowledge Base ────────────────────────────────────────────────────────────
# Pattern keys are regex strings; first match wins.
KB: dict[str, str] = {
    r"medicine|mbchb|doctor|surgeon|clinical officer":
        "Medicine (MBChB) needs A Plain (12 points) with B+ in Biology, Chemistry and Physics. "
        "Top schools: UoN (6 yrs), Moi University, MKU. 1-year government internship required. "
        "Clinical Medicine (C+) via KMTC is a faster pathway. Starting salary: KES 80K–100K/month "
        "public service, much higher in private practice.",

    r"helb|loan|bursary|fees|funding|scholarship":
        "HELB offers up to KES 60,000/year. Apply at helb.co.ke between February–May. "
        "Interest: 4% p.a., repayable over 10 years. Also check: CDF bursaries (contact your MP), "
        "County bursary (County Education Office), Equity Wings to Fly, and university scholarships.",

    r"engineering|mechanical|civil|electrical|structural|chemical":
        "Engineering is booming in Kenya (+15%+ NBS 2024). Top fields: Civil, Electrical, Software. "
        "Entry: B+ mean, A in Maths and Physics. Top schools: JKUAT, UoN, TU-K, DeKUT. "
        "IEK membership required for professional practice.",

    r"computer science|software|coding|tech|it\b|ict|data science|machine learning|artificial intelligence|cybersecurity|blockchain":
        "CS/IT is Kenya's fastest-growing sector (+32–42% NBS 2024). Silicon Savannah (Nairobi) is "
        "Africa's tech hub. Median salary KES 90K–200K+/month. Top sub-fields: Cybersecurity, AI/ML, "
        "Data Science, Cloud/DevOps, Blockchain/FinTech.",

    r"law|lawyer|advocate|llb|legal|paralegal":
        "Law (LLB) needs B+ (10 pts) and strong English. 4 years university + 1 year Kenya School "
        "of Law (KSL). Starting KES 60K–300K+ depending on specialisation. Emerging niches: "
        "Tax law, cyber law, environmental law.",

    r"c\+|c plus|low grade|seven points|diploma|kmtc|tvet":
        "With C+ you have great options! KMTC for Clinical Medicine, Nursing, Lab Tech (3 yrs). "
        "Business/IT diploma at technical institutes. After your diploma you can upgrade to a degree "
        "via bridging courses at MKU, KU, and others.",

    r"salary|pay|earn|high paying|highest paying|lucrative":
        "Highest paying Kenyan graduates (2024 monthly median): 1. AI/ML Engineer KES 120K–200K, "
        "2. Actuarial Science KES 100K–180K, 3. Medicine KES 80K–200K+, "
        "4. Cybersecurity KES 100K–180K, 5. Computer Science/Data Science KES 90K–150K.",

    r"nursing|pharmacy|physiotherapy|medical laboratory|radiography|dentistry":
        "Health professions are in very high demand. Nursing (+25% NBS) — KES 45K–90K/month, "
        "strong UK/Canada demand. Pharmacy (B Plain) — KES 60K–100K. "
        "Dentistry (A-) — KES 80K–200K private practice.",

    r"agriculture|agri|farming|horticulture|veterinary|food science|fisheries":
        "Agriculture is crucial in Kenya (+14% NBS). Egerton University is the top institution. "
        "Horticulture exports earn billions annually. Food Technology growing with KEBS compliance. "
        "Vet Medicine (B Plain, 5 yrs) is high demand.",

    r"confused|don.?t know|not sure|help|what should i|undecided|career guidance":
        "Completely normal! Try this: ① Check your strongest KCSE cluster subjects. "
        "② Select interests that genuinely excite you. ③ Think about work setting — lab, field, office, studio? "
        "④ Complete the SmartCourse Assessment for a personalised WSM-backed recommendation!",

    r"kuccps|admission|cutoff|placement|university application":
        "University admission is through KUCCPS at kuccps.ac.ke. Apply during Oct–Nov window. "
        "Select up to 6 course choices. Government-sponsored (competitive) vs self-sponsored "
        "(more accessible but costlier). KCSE certificate required.",

    r"strathmore|usiu|private university|kabarak|mku":
        "Private universities cost more (KES 150K–400K/semester) but offer globally-recognised degrees. "
        "Strathmore — best for Business/Finance/CFA. USIU — best for International Relations/Psychology. "
        "MKU — most affordable private with widest range. HELB available for all accredited institutions.",

    r"murang.?a|mut\b|muranga university":
        "Murang'a University of Technology (MUT) is a public university offering Engineering, IT, "
        "Business, Applied Sciences, and Agriculture. Located in Murang'a Town, established 2016, "
        "40+ programmes. Website: mut.ac.ke. Strong STEM focus and affordable as a public institution.",

    r"renewable energy|solar|geothermal|green energy|wind energy":
        "Renewable Energy Engineering is booming in Kenya. KenGen geothermal, solar installations, "
        "and wind power (Lake Turkana Wind Farm) are massive employers. JKUAT, UoN, DeKUT and MUT "
        "offer relevant programmes. Starting KES 75K–120K/month.",

    r"entrepreneurship|startup|biashara|business idea|innovation":
        "Kenya has Africa's most vibrant startup ecosystem (Nairobi Silicon Savannah). "
        "iHub, Antler Kenya, Mara Mentor support graduates. Relevant courses: Entrepreneurship & "
        "Innovation, Business Administration, Computer Science, Marketing.",
}

FALLBACKS: list[str] = [
    "I can help with: course selection, KCSE requirements, HELB applications, university comparisons, "
    "and career paths. What would you like to know?",
    "Complete the SmartCourse Assessment for a personalised data-backed recommendation based on "
    "your actual KCSE results!",
    "Great question! Try asking about specific courses, minimum grades, career prospects, salary "
    "expectations, HELB loans, or KUCCPS admission.",
    "As a KCSE graduate, you have many exciting paths ahead. Whether aiming for medicine, "
    "engineering, business, arts, or vocational training — ask me anything specific!",
]


def match_kb(message: str) -> str | None:
    """Return the first KB response whose regex pattern matches the message."""
    lower = message.lower()
    for pattern, response in KB.items():
        try:
            if re.search(pattern, lower):
                return response
        except re.error:
            pass
    return None


def call_openai(message: str, student_profile: dict) -> str | None:
    """
    Call OpenAI GPT-4o-mini if OPENAI_API_KEY is set.
    Returns the answer string or None on any failure.
    """
    api_key = os.getenv("OPENAI_API_KEY", "").strip()
    if not api_key:
        return None

    name    = student_profile.get("name", "Student")
    county  = student_profile.get("county", "Kenya")
    grade   = student_profile.get("grade", "unknown")

    system_prompt = (
        "You are Mshauri, an expert Kenyan university course counsellor for the SmartCourse Kenya DSS. "
        "You help KCSE graduates choose the right university course based on their grades, interests, "
        "and career goals. Keep responses concise (max 3 sentences), factual about Kenya's education "
        f"system, and encouraging. Student context: Name: {name}, County: {county}, Grade: {grade}."
    )

    try:
        response = requests.post(
            "https://api.openai.com/v1/chat/completions",
            headers={
                "Content-Type":  "application/json",
                "Authorization": f"Bearer {api_key}",
            },
            json={
                "model":      "gpt-4o-mini",
                "max_tokens": 250,
                "messages": [
                    {"role": "system", "content": system_prompt},
                    {"role": "user",   "content": message},
                ],
            },
            timeout=10,
        )
        if response.ok:
            return response.json()["choices"][0]["message"]["content"]
    except requests.RequestException as exc:
        print(f"[OpenAI] Request failed: {exc}")
    return None


# ── Route ─────────────────────────────────────────────────────────────────────

@advisory_bp.route("/ask", methods=["POST"])
@optional_auth
def ask():
    """
    POST /api/advisory/ask
    Body: { message, studentProfile: { name, county, grade, cluster } }
    Returns: { success, answer, source }
    """
    data            = request.get_json(silent=True) or {}
    message         = data.get("message", "").strip()
    student_profile = data.get("studentProfile", {})

    if not message:
        return jsonify({"error": "message is required"}), 400

    user_id = g.current_user.get("userId") if g.current_user else None

    # ── Priority: KB → OpenAI → Fallback ────────────────────────────────────
    kb_answer = match_kb(message)
    if kb_answer:
        answer, source = kb_answer, "kb"
    else:
        ai_answer = call_openai(message, student_profile)
        if ai_answer:
            answer, source = ai_answer, "ai"
        else:
            answer, source = random.choice(FALLBACKS), "fallback"

    # Log the interaction (non-fatal if DB write fails)
    try:
        with get_db() as db:
            db.execute(
                "INSERT INTO advisory_logs (id, user_id, message, response, source) VALUES (?,?,?,?,?)",
                (str(uuid.uuid4()), user_id, message[:500], answer[:1000], source)
            )
    except Exception:
        pass

    return jsonify({"success": True, "answer": answer, "source": source})
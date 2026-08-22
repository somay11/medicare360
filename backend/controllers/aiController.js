// Clinical Knowledge Base for Smart Triage
const CLINICAL_KNOWLEDGE_BASE = [
    {
        keywords: ["chest pain", "tightness in chest", "arm pain", "shortness of breath", "heart racing", "jaw pain"],
        specialty: "Cardiology",
        urgency: "Emergency / High Urgency",
        urgencyLevel: "emergency",
        possibleConditions: [
            { name: "Acute Coronary Syndrome / Angina", confidence: "88%", description: "Reduced blood flow to the heart muscles requiring urgent ECG assessment." },
            { name: "Arrhythmia / Tachycardia", confidence: "74%", description: "Irregular or unusually rapid heart rhythm." },
            { name: "Costochondritis", confidence: "45%", description: "Inflammation of the cartilage that connects a rib to the breastbone." },
        ],
        recommendedActions: [
            "Seek immediate emergency medical attention or dial 911 if accompanied by severe dizziness, sweating, or pain radiating to jaw/left arm.",
            "Schedule an immediate consultation with an accredited Cardiologist.",
            "Refrain from vigorous physical exertion until cleared by an ECG and Cardiac Troponin assessment.",
        ],
        suggestedLabTests: ["12-Lead ECG", "Cardiac Troponin I / T", "Lipid Panel", "Echocardiogram"],
    },
    {
        keywords: ["headache", "migraine", "dizziness", "numbness", "vision blur", "vertigo", "tingling"],
        specialty: "Neurology",
        urgency: "Moderate to Urgent",
        urgencyLevel: "moderate",
        possibleConditions: [
            { name: "Migraine with Aura", confidence: "85%", description: "Recurrent throbbing headache often accompanied by sensory disturbances and nausea." },
            { name: "Tension Headache", confidence: "78%", description: "Diffuse, mild to moderate pain described as a tight band around the forehead." },
            { name: "Benign Paroxysmal Positional Vertigo (BPPV)", confidence: "62%", description: "Inner ear problem causing brief episodes of dizziness with head movement changes." },
        ],
        recommendedActions: [
            "Rest in a quiet, dark environment with adequate hydration.",
            "Consult with a Neurologist if headaches increase in frequency or wake you from sleep.",
            "Seek emergency care if headache is described as sudden, severe ('thunderclap'), or with focal facial weakness.",
        ],
        suggestedLabTests: ["Neurological Physical Exam", "MRI / CT Brain Scan", "Cervical Spine X-Ray"],
    },
    {
        keywords: ["fever", "cough", "sore throat", "wheezing", "congestion", "runny nose", "chills"],
        specialty: "Pulmonology & General Medicine",
        urgency: "Moderate",
        urgencyLevel: "moderate",
        possibleConditions: [
            { name: "Upper Respiratory Tract Infection (Viral)", confidence: "90%", description: "Viral infection affecting the nose, throat, and airways." },
            { name: "Bronchitis / Pneumonia", confidence: "65%", description: "Infection causing inflammation in the air sacs in one or both lungs." },
            { name: "Seasonal Allergic Rhinitis", confidence: "50%", description: "Allergic response causing nasal congestion and throat irritation." },
        ],
        recommendedActions: [
            "Maintain high fluid intake (warm water, electrolytes, broths) and monitor temperature with a thermometer.",
            "Use steam inhalation and saline nasal sprays to soothe airway mucosa.",
            "Book a General Physician consultation if fever persists above 102°F (38.9°C) for over 48 hours.",
        ],
        suggestedLabTests: ["Complete Blood Count (CBC)", "Chest X-Ray (PA View)", "Influenza & COVID-19 PCR"],
    },
    {
        keywords: ["stomach pain", "acid reflux", "heartburn", "nausea", "vomiting", "diarrhea", "bloating", "cramps"],
        specialty: "Gastroenterology",
        urgency: "Moderate",
        urgencyLevel: "moderate",
        possibleConditions: [
            { name: "Gastroesophageal Reflux Disease (GERD)", confidence: "86%", description: "Stomach acid repeatedly flowing back into the tube connecting mouth and stomach." },
            { name: "Acute Gastroenteritis", confidence: "79%", description: "Intestinal infection marked by diarrhea, abdominal cramps, nausea, and fever." },
            { name: "Gastritis / Peptic Ulcer", confidence: "68%", description: "Inflammation or open sores in the protective lining of the stomach." },
        ],
        recommendedActions: [
            "Adopt a bland diet (BRAT: Bananas, Rice, Applesauce, Toast) and avoid spicy, greasy, or caffeinated items.",
            "Stay hydrated using oral rehydration salts (ORS).",
            "Consult a Gastroenterologist if abdominal pain is acute or accompanied by persistent vomiting.",
        ],
        suggestedLabTests: ["H. Pylori Antigen Test", "Abdominal Ultrasound", "Liver Function Panel (LFT)"],
    },
    {
        keywords: ["joint pain", "back pain", "knee swelling", "stiffness", "muscle ache", "sprain"],
        specialty: "Orthopedics",
        urgency: "Low to Moderate",
        urgencyLevel: "low",
        possibleConditions: [
            { name: "Osteoarthritis / Degenerative Joint Disease", confidence: "82%", description: "Wearing down of the protective tissue at the ends of bones over time." },
            { name: "Lumbar Musculoskeletal Strain", confidence: "80%", description: "Stretching or tearing of muscle or tendon fibers in the lower lumbar region." },
            { name: "Tendonitis / Bursitis", confidence: "60%", description: "Inflammation of the tendon or lubricating fluid sacs surrounding joints." },
        ],
        recommendedActions: [
            "Apply the R.I.C.E. protocol (Rest, Ice, Compression, Elevation) for acute localized swelling.",
            "Avoid high-impact loading and maintain ergonomic posture.",
            "Schedule an appointment with an Orthopedic Surgeon or Physiotherapist for targeted rehabilitation.",
        ],
        suggestedLabTests: ["Digital Joint X-Ray", "Serum Uric Acid (Gout Screen)", "MRI Musculoskeletal Study"],
    },
    {
        keywords: ["rash", "skin itch", "eczema", "hives", "redness", "acne", "dry skin"],
        specialty: "Dermatology",
        urgency: "Low",
        urgencyLevel: "low",
        possibleConditions: [
            { name: "Contact / Atopic Dermatitis", confidence: "88%", description: "Skin inflammation caused by contact with a substance or allergic predisposition." },
            { name: "Urticaria (Allergic Hives)", confidence: "75%", description: "Red, itchy welts that result from a skin reaction to foods or environmental triggers." },
            { name: "Eczema Flare-up", confidence: "70%", description: "Dry, sensitive skin prone to itching and inflammation." },
        ],
        recommendedActions: [
            "Apply gentle, fragrance-free emollient moisturizers and avoid harsh detergents.",
            "Avoid scratching to prevent secondary bacterial infection.",
            "Consult a Dermatologist for specialized topical treatment.",
        ],
        suggestedLabTests: ["Skin Allergy Patch Test", "Total Serum IgE Level"],
    },
];

// @desc    Analyze symptoms using clinical algorithmic triage
// @route   POST /api/ai/symptom-check
// @access  Public
export const analyzeSymptoms = async (req, res, next) => {
    try {
        const { symptoms, patientAge, patientGender, duration, medicalHistory } = req.body;

        if (!symptoms || symptoms.trim().length === 0) {
            res.status(400);
            throw new Error("Please enter your symptoms to run analysis");
        }

        const inputLower = symptoms.toLowerCase();

        // Match against clinical knowledge base
        let bestMatch = null;
        let highestScore = 0;

        for (const entry of CLINICAL_KNOWLEDGE_BASE) {
            let score = 0;
            for (const kw of entry.keywords) {
                if (inputLower.includes(kw)) {
                    score += 2;
                }
            }
            if (score > highestScore) {
                highestScore = score;
                bestMatch = entry;
            }
        }

        // Fallback default clinical response
        if (!bestMatch || highestScore === 0) {
            bestMatch = {
                specialty: "General Internal Medicine",
                urgency: "Moderate Review Recommended",
                urgencyLevel: "moderate",
                possibleConditions: [
                    { name: "General Malaise / Non-Specific Clinical Presentation", confidence: "70%", description: "Symptoms require a comprehensive clinical examination by a primary care physician." },
                    { name: "Subclinical Viral Illness", confidence: "60%", description: "Early-stage systemic response to environmental or viral factors." },
                ],
                recommendedActions: [
                    "Keep a detailed log of symptom frequency, onset triggers, and temperature readings.",
                    "Schedule a full clinical consultation with a General Physician for diagnosis and personalized guidance.",
                ],
                suggestedLabTests: ["Comprehensive Metabolic Panel (CMP)", "Complete Blood Count (CBC)"],
            };
        }

        res.json({
            success: true,
            analysis: {
                querySummary: symptoms,
                recommendedSpecialty: bestMatch.specialty,
                urgency: bestMatch.urgency,
                urgencyLevel: bestMatch.urgencyLevel,
                possibleConditions: bestMatch.possibleConditions,
                recommendedActions: bestMatch.recommendedActions,
                suggestedLabTests: bestMatch.suggestedLabTests,
                timestamp: new Date().toISOString(),
                disclaimer: "This triage analysis is generated for clinical informational purposes and does not replace emergency medical advice.",
            },
        });
    } catch (error) {
        next(error);
    }
};

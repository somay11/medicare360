import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Appointment from "./models/Appointment.js";
import MedicalRecord from "./models/MedicalRecord.js";
import LabReport from "./models/LabReport.js";
import Medicine from "./models/Medicine.js";
import Order from "./models/Order.js";
import Invoice from "./models/Invoice.js";

dotenv.config();

export const seedData = async () => {
    // Clear existing data
    await User.deleteMany({});
    await Appointment.deleteMany({});
    await MedicalRecord.deleteMany({});
    await LabReport.deleteMany({});
    await Medicine.deleteMany({});
    await Order.deleteMany({});
    await Invoice.deleteMany({});
    console.log("Cleared existing data...");

    // Create admin
    const admin = await User.create({
        name: "Admin User",
        email: "admin@medicare360.com",
        password: "admin123",
        role: "admin",
        phone: "+1-555-0100",
    });
    console.log("Admin created:", admin.email);

    // Create doctors
    const doctors = await User.create([
        {
            name: "Dr. Sarah Johnson",
            email: "sarah@medicare360.com",
            password: "doctor123",
            role: "doctor",
            phone: "+1-555-0101",
            doctorProfile: {
                specialization: "Cardiology",
                licenseNumber: "MD-CARD-001",
                experience: 15,
                consultationFee: 150,
                availableDays: ["Monday", "Wednesday", "Friday"],
                availableTime: "9:00 AM - 5:00 PM",
                bio: "Board-certified cardiologist with 15 years of experience in interventional cardiology and preventive heart care.",
                rating: 4.8,
                totalRatings: 124,
            },
        },
        {
            name: "Dr. Michael Chen",
            email: "michael@medicare360.com",
            password: "doctor123",
            role: "doctor",
            phone: "+1-555-0102",
            doctorProfile: {
                specialization: "Neurology",
                licenseNumber: "MD-NEUR-002",
                experience: 12,
                consultationFee: 280,
                availableDays: ["Tuesday", "Thursday", "Saturday"],
                availableTime: "10:00 AM - 6:00 PM",
                bio: "Neurologist specializing in stroke prevention, epilepsy management, and neurodegenerative disorders.",
                rating: 4.9,
                totalRatings: 98,
            },
        },
        {
            name: "Dr. Emily Rodriguez",
            email: "emily@medicare360.com",
            password: "doctor123",
            role: "doctor",
            phone: "+1-555-0103",
            doctorProfile: {
                specialization: "Pediatrics",
                licenseNumber: "MD-PED-003",
                experience: 10,
                consultationFee: 120,
                availableDays: ["Monday", "Tuesday", "Thursday", "Friday"],
                availableTime: "8:00 AM - 4:00 PM",
                bio: "Pediatrician dedicated to providing comprehensive care for children from birth through adolescence.",
                rating: 4.7,
                totalRatings: 156,
            },
        },
        {
            name: "Dr. James Wilson",
            email: "james@medicare360.com",
            password: "doctor123",
            role: "doctor",
            phone: "+1-555-0104",
            doctorProfile: {
                specialization: "Orthopedics",
                licenseNumber: "MD-ORTH-004",
                experience: 18,
                consultationFee: 300,
                availableDays: ["Wednesday", "Friday", "Saturday"],
                availableTime: "9:00 AM - 5:00 PM",
                bio: "Orthopedic surgeon with expertise in sports medicine, joint replacement, and minimally invasive procedures.",
                rating: 4.6,
                totalRatings: 87,
            },
        },
        {
            name: "Dr. Priya Sharma",
            email: "priya@medicare360.com",
            password: "doctor123",
            role: "doctor",
            phone: "+1-555-0105",
            doctorProfile: {
                specialization: "Dermatology",
                licenseNumber: "MD-DERM-005",
                experience: 8,
                consultationFee: 130,
                availableDays: ["Monday", "Wednesday", "Thursday"],
                availableTime: "11:00 AM - 7:00 PM",
                bio: "Dermatologist focused on medical and cosmetic dermatology, skin cancer screening, and acne treatment.",
                rating: 4.9,
                totalRatings: 112,
            },
        },
        {
            name: "Dr. Robert Kim",
            email: "robert@medicare360.com",
            password: "doctor123",
            role: "doctor",
            phone: "+1-555-0106",
            doctorProfile: {
                specialization: "General Medicine",
                licenseNumber: "MD-GEN-006",
                experience: 20,
                consultationFee: 400,
                availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                availableTime: "8:00 AM - 6:00 PM",
                bio: "Experienced general practitioner providing comprehensive primary care for the entire family.",
                rating: 4.5,
                totalRatings: 203,
            },
        },
    ]);
    console.log(`Created ${doctors.length} doctors`);

    // Create patients
    const patients = await User.create([
        {
            name: "John Smith",
            email: "john@example.com",
            password: "patient123",
            role: "patient",
            phone: "+1-555-0201",
            patientProfile: {
                dateOfBirth: new Date("1985-03-15"),
                gender: "male",
                bloodGroup: "O+",
                address: "123 Main Street, New York, NY 10001",
                emergencyContact: "+1-555-0301",
                allergies: ["Penicillin", "Peanuts"],
                medicalHistory: ["Hypertension", "Asthma"],
            },
        },
        {
            name: "Jane Doe",
            email: "jane@example.com",
            password: "patient123",
            role: "patient",
            phone: "+1-555-0202",
            patientProfile: {
                dateOfBirth: new Date("1990-07-22"),
                gender: "female",
                bloodGroup: "A+",
                address: "456 Oak Avenue, Los Angeles, CA 90001",
                emergencyContact: "+1-555-0302",
                allergies: ["Sulfa drugs"],
                medicalHistory: ["Migraine"],
            },
        },
        {
            name: "David Brown",
            email: "david@example.com",
            password: "patient123",
            role: "patient",
            phone: "+1-555-0203",
            patientProfile: {
                dateOfBirth: new Date("1978-11-08"),
                gender: "male",
                bloodGroup: "B+",
                address: "789 Pine Road, Chicago, IL 60601",
                emergencyContact: "+1-555-0303",
                allergies: [],
                medicalHistory: ["Diabetes Type 2"],
            },
        },
        {
            name: "Maria Garcia",
            email: "maria@example.com",
            password: "patient123",
            role: "patient",
            phone: "+1-555-0204",
            patientProfile: {
                dateOfBirth: new Date("1995-01-30"),
                gender: "female",
                bloodGroup: "AB+",
                address: "321 Cedar Lane, Houston, TX 77001",
                emergencyContact: "+1-555-0304",
                allergies: ["Latex"],
                medicalHistory: [],
            },
        },
        {
            name: "Test Patient",
            email: "patient@medicare360.com",
            password: "patient123",
            role: "patient",
            phone: "+1-555-0205",
            patientProfile: {
                dateOfBirth: new Date("1992-05-20"),
                gender: "female",
                bloodGroup: "O-",
                address: "654 Maple Drive, Miami, FL 33101",
                emergencyContact: "+1-555-0305",
                allergies: ["Aspirin"],
                medicalHistory: ["Seasonal Allergies"],
            },
        },
    ]);
    console.log(`Created ${patients.length} patients`);

    // Create appointments
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);

    const appointments = await Appointment.create([
        {
            patient: patients[0]._id,
            doctor: doctors[0]._id,
            date: tomorrow,
            time: "10:00 AM",
            reason: "Annual heart checkup and blood pressure review",
            status: "confirmed",
            type: "in-person",
            feePaid: 150,
            paymentStatus: "paid",
        },
        {
            patient: patients[1]._id,
            doctor: doctors[1]._id,
            date: nextWeek,
            time: "2:00 PM",
            reason: "Follow-up for migraine treatment",
            status: "pending",
            type: "video",
        },
        {
            patient: patients[2]._id,
            doctor: doctors[5]._id,
            date: lastWeek,
            time: "9:30 AM",
            reason: "Diabetes management consultation",
            status: "completed",
            type: "in-person",
            feePaid: 100,
            paymentStatus: "paid",
        },
        {
            patient: patients[3]._id,
            doctor: doctors[2]._id,
            date: tomorrow,
            time: "11:00 AM",
            reason: "Child vaccination appointment",
            status: "confirmed",
            type: "in-person",
            feePaid: 120,
            paymentStatus: "paid",
        },
        {
            patient: patients[4]._id,
            doctor: doctors[4]._id,
            date: nextWeek,
            time: "3:30 PM",
            reason: "Skin rash consultation",
            status: "pending",
            type: "phone",
        },
        {
            patient: patients[0]._id,
            doctor: doctors[3]._id,
            date: lastWeek,
            time: "1:00 PM",
            reason: "Knee pain evaluation",
            status: "completed",
            type: "in-person",
            feePaid: 200,
            paymentStatus: "paid",
        },
    ]);
    console.log(`Created ${appointments.length} appointments`);

    // Create medical records
    const records = await MedicalRecord.create([
        {
            patient: patients[2]._id,
            doctor: doctors[5]._id,
            appointment: appointments[2]._id,
            diagnosis: "Type 2 Diabetes Mellitus - Controlled",
            symptoms: "Increased thirst, frequent urination, fatigue",
            treatmentPlan: "Continue Metformin 500mg twice daily. Maintain low-glycemic diet. Exercise 30 minutes daily.",
            notes: "Patient showing good response to current treatment. HbA1c improved from 8.2% to 7.1%.",
            vitals: {
                temperature: 98.6,
                bloodPressure: "130/85",
                heartRate: 78,
                weight: 82,
                height: 175,
                oxygenSaturation: 98,
            },
            prescriptions: [
                {
                    medicineName: "Metformin",
                    dosage: "500mg",
                    frequency: "Twice daily",
                    duration: "3 months",
                    instructions: "Take with meals",
                },
                {
                    medicineName: "Atorvastatin",
                    dosage: "20mg",
                    frequency: "Once daily",
                    duration: "3 months",
                    instructions: "Take at bedtime",
                },
            ],
        },
        {
            patient: patients[0]._id,
            doctor: doctors[3]._id,
            appointment: appointments[5]._id,
            diagnosis: "Mild Osteoarthritis - Right Knee",
            symptoms: "Knee pain with activity, mild swelling, stiffness in morning",
            treatmentPlan: "Physical therapy 2x/week. NSAIDs as needed. Weight management program.",
            notes: "X-ray shows mild joint space narrowing. No surgical intervention needed at this time.",
            vitals: {
                temperature: 98.4,
                bloodPressure: "125/80",
                heartRate: 72,
                weight: 88,
                height: 180,
                oxygenSaturation: 99,
            },
            prescriptions: [
                {
                    medicineName: "Ibuprofen",
                    dosage: "400mg",
                    frequency: "As needed",
                    duration: "2 weeks",
                    instructions: "Take with food, max 3x daily",
                },
                {
                    medicineName: "Glucosamine-Chondroitin",
                    dosage: "1500mg",
                    frequency: "Once daily",
                    duration: "3 months",
                    instructions: "Take with breakfast",
                },
            ],
        },
    ]);
    console.log(`Created ${records.length} medical records`);

    // Create lab reports
    const labs = await LabReport.create([
        {
            patient: patients[2]._id,
            doctor: doctors[5]._id,
            testName: "Complete Blood Count (CBC)",
            testCategory: "blood",
            testDate: lastWeek,
            resultDate: lastWeek,
            status: "completed",
            results: [
                {
                    parameter: "Hemoglobin",
                    value: "14.2",
                    unit: "g/dL",
                    referenceRange: "13.5-17.5",
                    isAbnormal: false,
                },
                {
                    parameter: "White Blood Cells",
                    value: "7,500",
                    unit: "/μL",
                    referenceRange: "4,500-11,000",
                    isAbnormal: false,
                },
                {
                    parameter: "Platelets",
                    value: "250,000",
                    unit: "/μL",
                    referenceRange: "150,000-450,000",
                    isAbnormal: false,
                },
            ],
            summary: "All values within normal range.",
        },
        {
            patient: patients[2]._id,
            doctor: doctors[5]._id,
            testName: "HbA1c Test",
            testCategory: "blood",
            testDate: lastWeek,
            resultDate: lastWeek,
            status: "completed",
            results: [
                {
                    parameter: "HbA1c",
                    value: "7.1",
                    unit: "%",
                    referenceRange: "4.0-5.6",
                    isAbnormal: true,
                },
            ],
            summary: "Improved from previous 8.2%. Continue current management plan.",
        },
        {
            patient: patients[0]._id,
            doctor: doctors[3]._id,
            testName: "Knee X-Ray",
            testCategory: "imaging",
            testDate: lastWeek,
            resultDate: lastWeek,
            status: "completed",
            results: [
                {
                    parameter: "Joint Space",
                    value: "Mild narrowing",
                    unit: "",
                    referenceRange: "Normal",
                    isAbnormal: true,
                },
            ],
            summary: "Mild osteoarthritis changes noted in right knee.",
        },
    ]);
    console.log(`Created ${labs.length} lab reports`);

    // Create Pharmacy Medicines Catalog
    const medicines = await Medicine.create([
        {
            name: "Amoxicillin Trihydrate",
            genericName: "Amoxicillin",
            category: "Antibiotics",
            dosageForm: "Capsule",
            strength: "500mg",
            manufacturer: "Novartis Pharma",
            price: 18.50,
            inStock: true,
            stockCount: 250,
            prescriptionRequired: true,
            description: "Broad-spectrum beta-lactam antibiotic used to treat bacterial respiratory and ENT infections.",
            sideEffects: ["Mild nausea", "Diarrhea", "Headache"],
            rating: 4.8,
        },
        {
            name: "Lipitor (Atorvastatin)",
            genericName: "Atorvastatin Calcium",
            category: "Cardiology",
            dosageForm: "Tablet",
            strength: "20mg",
            manufacturer: "Pfizer Inc",
            price: 24.99,
            inStock: true,
            stockCount: 180,
            prescriptionRequired: true,
            description: "HMG-CoA reductase inhibitor used to lower LDL cholesterol and reduce cardiovascular risk.",
            sideEffects: ["Muscle aches", "Mild digestive discomfort"],
            rating: 4.9,
        },
        {
            name: "Metformin Hydrochloride",
            genericName: "Metformin ER",
            category: "Diabetes",
            dosageForm: "Tablet",
            strength: "850mg",
            manufacturer: "Merck Healthcare",
            price: 14.25,
            inStock: true,
            stockCount: 300,
            prescriptionRequired: true,
            description: "First-line oral anti-hyperglycemic medication for the management of Type-2 diabetes.",
            sideEffects: ["Abdominal fullness", "Metallic taste"],
            rating: 4.7,
        },
        {
            name: "Ventolin HFA (Albuterol)",
            genericName: "Albuterol Sulfate",
            category: "Respiratory",
            dosageForm: "Inhaler",
            strength: "90mcg / actuation",
            manufacturer: "GlaxoSmithKline",
            price: 32.00,
            inStock: true,
            stockCount: 95,
            prescriptionRequired: true,
            description: "Fast-acting bronchodilator for rapid relief of asthma bronchospasms and wheezing.",
            sideEffects: ["Transient tremor", "Elevated pulse"],
            rating: 4.9,
        },
        {
            name: "Ibuprofen Extra Strength",
            genericName: "Ibuprofen",
            category: "Pain Relief",
            dosageForm: "Tablet",
            strength: "400mg",
            manufacturer: "Johnson & Johnson",
            price: 9.99,
            inStock: true,
            stockCount: 500,
            prescriptionRequired: false,
            description: "Nonsteroidal anti-inflammatory drug (NSAID) for relief of arthritis, headache, and fever.",
            sideEffects: ["Mild stomach irritation"],
            rating: 4.8,
        },
        {
            name: "Omega-3 Triple Strength Fish Oil",
            genericName: "EPA / DHA Fatty Acids",
            category: "Vitamins & Supplements",
            dosageForm: "Capsule",
            strength: "1200mg",
            manufacturer: "Nature Made",
            price: 21.50,
            inStock: true,
            stockCount: 220,
            prescriptionRequired: false,
            description: "Cardioprotective dietary supplement supporting heart, brain, and joint mobility.",
            sideEffects: ["None reported"],
            rating: 4.9,
        },
    ]);
    console.log(`Created ${medicines.length} pharmacy medicines`);

    // Create Pharmacy Order for Demo Patient
    const sampleOrder = await Order.create({
        patient: patients[0]._id,
        items: [
            {
                medicine: medicines[1]._id,
                name: medicines[1].name,
                price: medicines[1].price,
                quantity: 2,
                strength: medicines[1].strength,
            },
            {
                medicine: medicines[4]._id,
                name: medicines[4].name,
                price: medicines[4].price,
                quantity: 1,
                strength: medicines[4].strength,
            },
        ],
        subtotal: 59.97,
        shippingFee: 0.00,
        totalAmount: 59.97,
        status: "shipped",
        shippingAddress: {
            street: "742 Evergreen Terrace",
            city: "Springfield",
            state: "IL",
            zipCode: "62704",
            country: "United States",
        },
        paymentMethod: "Credit Card",
        paymentStatus: "paid",
        prescriptionNote: "Verified by Dr. Sarah Johnson (Cardiology)",
        estimatedDeliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    });
    console.log("Created sample pharmacy order:", sampleOrder._id);

    // Create Clinical Invoices
    const invoices = await Invoice.create([
        {
            invoiceNumber: "INV-2026-00101",
            patient: patients[0]._id,
            doctor: doctors[0]._id,
            description: "Cardiology Specialist Consultation & Comprehensive EHR Review",
            category: "Consultation",
            items: [
                { description: "Specialist Clinical Consultation Fee", unitPrice: 150.00, quantity: 1, amount: 150.00 },
                { description: "Vital Signs & Cardiovascular Screening", unitPrice: 30.00, quantity: 1, amount: 30.00 },
            ],
            amount: 180.00,
            tax: 0,
            insuranceCoverage: 140.00,
            amountDue: 40.00,
            status: "paid",
            dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
            paidAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
            paymentMethod: "Credit Card",
        },
        {
            invoiceNumber: "INV-2026-00102",
            patient: patients[0]._id,
            doctor: doctors[0]._id,
            description: "Lipid Panel & Cardiac Troponin Diagnostic Laboratory Testing",
            category: "Diagnostic Lab",
            items: [
                { description: "Automated Lipid Panel Assay", unitPrice: 85.00, quantity: 1, amount: 85.00 },
                { description: "Pathology Specimen Handling & Digital Delivery", unitPrice: 15.00, quantity: 1, amount: 15.00 },
            ],
            amount: 100.00,
            tax: 0,
            insuranceCoverage: 80.00,
            amountDue: 20.00,
            status: "pending",
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            paymentMethod: "Health Insurance",
        },
        {
            invoiceNumber: "INV-2026-00103",
            patient: patients[1]._id,
            doctor: doctors[1]._id,
            description: "Neurological Follow-up & EEG Diagnostics",
            category: "Consultation",
            items: [
                { description: "Neurology Specialist Consultation", unitPrice: 280.00, quantity: 1, amount: 280.00 },
            ],
            amount: 280.00,
            tax: 0,
            insuranceCoverage: 200.00,
            amountDue: 80.00,
            status: "pending",
            dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
            paymentMethod: "Credit Card",
        },
    ]);
    console.log(`Created ${invoices.length} billing invoices`);

    console.log("\n✅ Seed data created successfully!");
    console.log("\nDemo Accounts:");
    console.log("  Admin:  admin@medicare360.com / admin123");
    console.log("  Doctor: sarah@medicare360.com / doctor123");
    console.log("  Patient: patient@medicare360.com / patient123");
};

// Run directly when this file is executed
if (process.argv[1] && process.argv[1].endsWith("seed.js")) {
    (async () => {
        try {
            await mongoose.connect(process.env.MONGO_URI);
            console.log("Connected to MongoDB...");
            await seedData();
            process.exit(0);
        } catch (error) {
            console.error("Error seeding data:", error);
            process.exit(1);
        }
    })();
}
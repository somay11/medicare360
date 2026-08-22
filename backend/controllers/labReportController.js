import LabReport from "../models/LabReport.js";
import User from "../models/User.js";
import { sendLabReportReady } from "../utils/sendEmail.js";
import { createNotification } from "../controllers/notificationController.js";

// @desc    Create a lab report
// @route   POST /api/labs
// @access  Private (Doctor/Admin)
export const createLabReport = async (req, res, next) => {
    try {
        const {
            patient,
            testName,
            testCategory,
            testDate,
            results,
            summary,
            notes,
            isConfidential,
        } = req.body;

        // Check if patient exists
        const patientUser = await User.findOne({ _id: patient, role: "patient" });
        if (!patientUser) {
            return res.status(404).json({
                success: false,
                message: "Patient not found",
            });
        }

        const labReport = await LabReport.create({
            patient,
            doctor: req.user._id,
            testName,
            testCategory,
            testDate,
            results,
            summary,
            notes,
            isConfidential,
            attachments: req.body.attachments || [],
        });

        const populatedReport = await LabReport.findById(labReport._id)
            .populate("patient", "name email phone avatar patientProfile")
            .populate("doctor", "name email phone avatar doctorProfile");

        // Send lab report ready email
        if (populatedReport.patient?.email) {
            sendLabReportReady(
                populatedReport.patient.email,
                populatedReport.patient.name,
                populatedReport
            ).catch((err) =>
                console.error("Failed to send lab report email:", err)
            );
        }

        // Create notification for patient
        if (populatedReport.patient?._id) {
            await createNotification({
                recipient: populatedReport.patient._id,
                title: "Lab Report Ready",
                message: `Your ${labReport.testName} report is now available for review.`,
                type: "lab",
                link: "/labs",
            });
        }

        res.status(201).json({
            success: true,
            labReport: populatedReport,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all lab reports (admin)
// @route   GET /api/labs
// @access  Private (Admin)
export const getLabReports = async (req, res, next) => {
    try {
        const { status } = req.query;

        let query = {};
        if (status) {
            query.status = status;
        }

        const labReports = await LabReport.find(query)
            .populate("patient", "name email phone avatar")
            .populate("doctor", "name email phone avatar doctorProfile")
            .sort({ testDate: -1 });

        res.json({
            success: true,
            count: labReports.length,
            labReports,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get my lab reports
// @route   GET /api/labs/my
// @access  Private
export const getMyLabReports = async (req, res, next) => {
    try {
        let query = {};

        if (req.user.role === "patient") {
            query.patient = req.user._id;
        } else if (req.user.role === "doctor") {
            query.doctor = req.user._id;
        }

        const labReports = await LabReport.find(query)
            .populate("patient", "name email phone avatar patientProfile")
            .populate("doctor", "name email phone avatar doctorProfile")
            .sort({ testDate: -1 });

        res.json({
            success: true,
            count: labReports.length,
            labReports,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single lab report
// @route   GET /api/labs/:id
// @access  Private
export const getLabReportById = async (req, res, next) => {
    try {
        const labReport = await LabReport.findById(req.params.id)
            .populate("patient", "name email phone avatar patientProfile")
            .populate("doctor", "name email phone avatar doctorProfile");

        if (!labReport) {
            return res.status(404).json({
                success: false,
                message: "Lab report not found",
            });
        }

        // Check authorization
        if (
            req.user.role !== "admin" &&
            labReport.patient._id.toString() !== req.user._id.toString() &&
            labReport.doctor._id.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to view this lab report",
            });
        }

        res.json({
            success: true,
            labReport,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update lab report
// @route   PUT /api/labs/:id
// @access  Private (Doctor/Admin)
export const updateLabReport = async (req, res, next) => {
    try {
        const labReport = await LabReport.findById(req.params.id);

        if (!labReport) {
            return res.status(404).json({
                success: false,
                message: "Lab report not found",
            });
        }

        // Check authorization
        if (
            req.user.role !== "admin" &&
            labReport.doctor.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to update this lab report",
            });
        }

        const {
            testName,
            testCategory,
            testDate,
            resultDate,
            results,
            summary,
            status,
            reportDocument,
            notes,
            isConfidential,
        } = req.body;

        labReport.testName = testName || labReport.testName;
        labReport.testCategory = testCategory || labReport.testCategory;
        labReport.testDate = testDate || labReport.testDate;
        labReport.resultDate = resultDate || labReport.resultDate;
        labReport.results = results || labReport.results;
        labReport.summary = summary || labReport.summary;
        labReport.status = status || labReport.status;
        labReport.reportDocument = reportDocument || labReport.reportDocument;
        labReport.notes = notes || labReport.notes;
        labReport.isConfidential =
            isConfidential !== undefined ? isConfidential : labReport.isConfidential;
        labReport.attachments = req.body.attachments || labReport.attachments;

        const updatedReport = await labReport.save();

        res.json({
            success: true,
            labReport: updatedReport,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete lab report
// @route   DELETE /api/labs/:id
// @access  Private (Admin)
export const deleteLabReport = async (req, res, next) => {
    try {
        const labReport = await LabReport.findById(req.params.id);

        if (!labReport) {
            return res.status(404).json({
                success: false,
                message: "Lab report not found",
            });
        }

        await labReport.deleteOne();

        res.json({
            success: true,
            message: "Lab report deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};
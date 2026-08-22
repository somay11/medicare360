import { uploadSingle } from "../middleware/uploadMiddleware.js";

// @desc    Upload a single file (prescription or lab report attachment)
// @route   POST /api/upload
// @access  Private
export const uploadFile = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded. Please select a file.",
            });
        }

        const protocol = req.protocol;
        const host = req.get("host");
        const fileUrl = `${protocol}://${host}/uploads/${req.file.filename}`;

        res.status(201).json({
            success: true,
            message: "File uploaded successfully",
            file: {
                fileName: req.file.originalname,
                fileUrl,
                fileType: req.file.mimetype,
                fileSize: req.file.size,
            },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Upload multiple files
// @route   POST /api/upload/multiple
// @access  Private
export const uploadMultipleFiles = async (req, res, next) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No files uploaded. Please select at least one file.",
            });
        }

        const protocol = req.protocol;
        const host = req.get("host");

        const uploadedFiles = req.files.map((file) => ({
            fileName: file.originalname,
            fileUrl: `${protocol}://${host}/uploads/${file.filename}`,
            fileType: file.mimetype,
            fileSize: file.size,
        }));

        res.status(201).json({
            success: true,
            message: `${req.files.length} file(s) uploaded successfully`,
            files: uploadedFiles,
        });
    } catch (error) {
        next(error);
    }
};

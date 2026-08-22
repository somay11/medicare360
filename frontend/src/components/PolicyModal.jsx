import { X } from "lucide-react";

const PolicyModal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-100 w-full max-w-2xl my-4 sm:my-auto animate-slide-up">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-indigo-700 p-4 sm:p-5 text-white flex items-center justify-between flex-shrink-0">
                    <h3 className="font-bold text-sm sm:text-base">{title}</h3>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-xl hover:bg-white/20 text-white/80 hover:text-white transition-colors flex-shrink-0"
                    >
                        <X className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-3 sm:space-y-4 max-h-[60vh] sm:max-h-[65vh] overflow-y-auto">
                    {children}
                </div>

                {/* Footer */}
                <div className="px-4 sm:px-6 py-3 sm:py-4 bg-slate-50 border-t border-slate-100 flex justify-end flex-shrink-0">
                    <button onClick={onClose} className="btn-secondary text-xs px-4 sm:px-5 py-2">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PolicyModal;

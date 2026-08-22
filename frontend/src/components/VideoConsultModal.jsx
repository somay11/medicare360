import { useState, useEffect } from "react";
import {
    Mic,
    MicOff,
    Video as VideoIcon,
    VideoOff,
    PhoneOff,
    MessageSquare,
    Send,
    User,
    ShieldCheck,
    Clock,
} from "lucide-react";
import toast from "react-hot-toast";

const VideoConsultModal = ({ isOpen, onClose, appointment, currentUser }) => {
    const [micOn, setMicOn] = useState(true);
    const [cameraOn, setCameraOn] = useState(true);
    const [messages, setMessages] = useState([
        { sender: "System", text: "End-to-end encrypted medical consultation channel established.", time: "Just now" },
    ]);
    const [inputText, setInputText] = useState("");
    const [secondsElapsed, setSecondsElapsed] = useState(0);

    useEffect(() => {
        let interval = null;
        if (isOpen) {
            interval = setInterval(() => {
                setSecondsElapsed((prev) => prev + 1);
            }, 1000);
        } else {
            setSecondsElapsed(0);
        }
        return () => clearInterval(interval);
    }, [isOpen]);

    const formatTimer = (secs) => {
        const mins = Math.floor(secs / 60);
        const rem = secs % 60;
        return `${mins.toString().padStart(2, "0")}:${rem.toString().padStart(2, "0")}`;
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;
        setMessages((prev) => [
            ...prev,
            {
                sender: currentUser?.name || "Me",
                text: inputText,
                time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            },
        ]);
        setInputText("");
    };

    const handleEndCall = () => {
        toast.success("Consultation call ended.");
        onClose();
    };

    if (!isOpen) return null;

    const doctorName = appointment?.doctor?.name || "Dr. Sarah Johnson";
    const patientName = appointment?.patient?.name || "Patient";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl w-full max-w-5xl h-[88vh] flex flex-col overflow-hidden animate-fade-in text-white">
                {/* Header */}
                <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></div>
                        <div>
                            <h3 className="font-bold text-sm sm:text-base">
                                Telehealth Video Consultation
                            </h3>
                            <p className="text-xs text-slate-400">
                                {doctorName} · {patientName}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="flex items-center px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono text-emerald-400">
                            <Clock className="h-3.5 w-3.5 mr-1.5" />
                            {formatTimer(secondsElapsed)}
                        </div>
                        <div className="hidden sm:flex items-center text-xs text-slate-400">
                            <ShieldCheck className="h-4 w-4 text-emerald-400 mr-1" />
                            HIPAA Compliant
                        </div>
                    </div>
                </div>

                {/* Main consultation viewport & chat */}
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 min-h-0 bg-slate-950">
                    {/* Video Area (2 cols) */}
                    <div className="lg:col-span-2 relative p-4 flex flex-col items-center justify-center bg-slate-950 overflow-hidden">
                        {/* Remote Doctor Video Feed simulation */}
                        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center shadow-inner">
                            <div className="text-center p-6 space-y-3">
                                <div className="h-28 w-28 rounded-full bg-gradient-to-tr from-primary-600 to-indigo-600 flex items-center justify-center text-3xl font-bold mx-auto ring-4 ring-primary-500/30 animate-pulse-subtle">
                                    {doctorName.split(" ").map((n) => n[0]).join("")}
                                </div>
                                <div>
                                    <p className="font-bold text-lg">{doctorName}</p>
                                    <p className="text-xs text-primary-400">Consultation Active · Audio & Video Connected</p>
                                </div>
                            </div>

                            {/* Local User Preview Feed (bottom right) */}
                            <div className="absolute bottom-4 right-4 w-36 h-28 sm:w-44 sm:h-32 bg-slate-800 rounded-xl border-2 border-slate-700 overflow-hidden shadow-2xl flex items-center justify-center">
                                {cameraOn ? (
                                    <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex flex-col items-center justify-center text-xs text-slate-300">
                                        <User className="h-8 w-8 text-slate-400 mb-1" />
                                        <span>You ({currentUser?.name?.split(" ")[0] || "Me"})</span>
                                    </div>
                                ) : (
                                    <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center text-xs text-slate-500">
                                        <VideoOff className="h-6 w-6 mb-1 text-rose-400" />
                                        <span>Camera Off</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Chat Sidebar (1 col) */}
                    <div className="hidden lg:flex flex-col border-l border-slate-800 bg-slate-900/60">
                        <div className="p-3 border-b border-slate-800 flex items-center space-x-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            <MessageSquare className="h-4 w-4" />
                            <span>Consultation Chat & Notes</span>
                        </div>

                        <div className="flex-1 p-3 overflow-y-auto space-y-2.5 text-xs">
                            {messages.map((m, i) => (
                                <div
                                    key={i}
                                    className={`p-2.5 rounded-xl ${
                                        m.sender === "System"
                                            ? "bg-slate-800/60 text-slate-400 text-[11px] border border-slate-700/50 text-center"
                                            : m.sender === currentUser?.name
                                            ? "bg-primary-600 text-white ml-6"
                                            : "bg-slate-800 text-slate-200 mr-6"
                                    }`}
                                >
                                    {m.sender !== "System" && (
                                        <div className="flex justify-between items-center mb-1 text-[10px] opacity-75">
                                            <span className="font-bold">{m.sender}</span>
                                            <span>{m.time}</span>
                                        </div>
                                    )}
                                    <p className="leading-relaxed">{m.text}</p>
                                </div>
                            ))}
                        </div>

                        <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-800 flex gap-2">
                            <input
                                type="text"
                                placeholder="Type a message or clinical note..."
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-primary-500"
                            />
                            <button type="submit" className="p-2 bg-primary-600 hover:bg-primary-700 rounded-xl text-white">
                                <Send className="h-4 w-4" />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Video Controls Bar */}
                <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-center space-x-4">
                    <button
                        onClick={() => setMicOn(!micOn)}
                        className={`p-3.5 rounded-2xl transition-all ${
                            micOn ? "bg-slate-800 hover:bg-slate-700 text-white" : "bg-rose-600 text-white"
                        }`}
                        title={micOn ? "Mute Microphone" : "Unmute Microphone"}
                    >
                        {micOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
                    </button>

                    <button
                        onClick={() => setCameraOn(!cameraOn)}
                        className={`p-3.5 rounded-2xl transition-all ${
                            cameraOn ? "bg-slate-800 hover:bg-slate-700 text-white" : "bg-rose-600 text-white"
                        }`}
                        title={cameraOn ? "Turn Camera Off" : "Turn Camera On"}
                    >
                        {cameraOn ? <VideoIcon className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
                    </button>

                    <button
                        onClick={handleEndCall}
                        className="px-6 py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm rounded-2xl shadow-lg transition-all flex items-center space-x-2"
                        title="End Consultation"
                    >
                        <PhoneOff className="h-5 w-5" />
                        <span>End Consultation</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VideoConsultModal;

import { createContext, useContext, useState, useEffect } from "react";
import { authAPI } from "../services/api";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [roleVersion, setRoleVersion] = useState(0);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const { data } = await authAPI.getMe();
                setUser(data.user);
            } catch (error) {
                console.error("Failed to load user:", error);
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                setToken(null);
                setUser(null);
            }
        };

        if (localStorage.getItem("token")) {
            loadUser();
        }
    }, []);

    const login = async (credentials) => {
        try {
            const { data } = await authAPI.login(credentials);
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            setToken(data.token);
            setUser(data.user);
            toast.success("Welcome back!");
            return { success: true, user: data.user };
        } catch (error) {
            const message =
                error.response?.data?.message ||
                "Login failed. Please try again.";
            toast.error(message);
            return { success: false, message };
        }
    };

    const register = async (userData) => {
        try {
            const { data } = await authAPI.register(userData);
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            setToken(data.token);
            setUser(data.user);
            toast.success("Account created successfully!");
            return { success: true, user: data.user };
        } catch (error) {
            const message =
                error.response?.data?.message ||
                "Registration failed. Please try again.";
            toast.error(message);
            return { success: false, message };
        }
    };

    const updateUser = (updatedUser) => {
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
        toast.success("Logged out successfully");
    };

    const switchRole = (role) => {
        const roleLabels = {
            patient: "Patient",
            doctor: "Doctor",
            admin: "Admin",
        };

        const updatedUser = {
            ...(user || { name: "Demo User", email: "demo@medicare360.com" }),
            role,
            roleLabel: roleLabels[role] || role,
        };

        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
        localStorage.setItem("userRole", role);
        setRoleVersion((v) => v + 1);
        toast.success(`Switched to ${roleLabels[role]} view`);
    };

    const value = {
        user,
        token,
        register,
        login,
        logout,
        updateUser,
        switchRole,
        roleVersion,
        isAuthenticated: !!user,
        isPatient: user?.role === "patient",
        isDoctor: user?.role === "doctor",
        isAdmin: user?.role === "admin",
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

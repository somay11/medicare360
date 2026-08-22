import { useState, useEffect } from "react";
import {
    Search,
    Users,
    UserCircle,
    Mail,
    Phone,
    Shield,
    Trash2,
    CheckCircle2,
    XCircle,
    UserCheck,
    Filter,
} from "lucide-react";
import { userAPI } from "../../services/api";
import Spinner from "../../components/Spinner";
import toast from "react-hot-toast";

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchUsers();
        }, 300);

        return () => clearTimeout(timer);
    }, [search, roleFilter]);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const params = {};
            if (search) params.search = search;
            if (roleFilter) params.role = roleFilter;

            const { data } = await userAPI.getAll(params);
            setUsers(data.users || []);
        } catch (error) {
            console.error("Failed to fetch users:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleActive = async (user) => {
        try {
            await userAPI.update(user._id, { isActive: !user.isActive });
            toast.success(
                `${user.name} is now ${user.isActive ? "deactivated" : "activated"}`
            );
            fetchUsers();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update user");
        }
    };

    const handleDelete = async (user) => {
        if (!window.confirm(`Are you sure you want to delete user: ${user.name}?`)) {
            return;
        }
        try {
            await userAPI.delete(user._id);
            toast.success("User account deleted successfully");
            fetchUsers();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete user");
        }
    };

    const getInitials = (name) => {
        return name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2) || "U";
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };

    const getRoleBadge = (role) => {
        const badges = {
            admin: "badge-purple",
            doctor: "badge-blue",
            patient: "badge-green",
        };
        return badges[role] || "badge-gray";
    };

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        User Identity & Access Management
                    </h2>
                    <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                        Manage platform accounts, roles, security permissions, and activation states
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <span className="badge badge-purple text-xs font-bold">
                        {users.length} Total Accounts
                    </span>
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="card p-3 flex-1 flex items-center bg-white">
                    <Search className="h-4 w-4 text-slate-400 mr-2 flex-shrink-0 ml-1" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name, email, or account ID..."
                        className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
                    />
                </div>
                <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="card p-3 bg-white text-xs font-semibold text-slate-700 border border-slate-200 focus:outline-none sm:w-48 cursor-pointer"
                >
                    <option value="">All Account Roles</option>
                    <option value="admin">Platform Admins</option>
                    <option value="doctor">Medical Doctors</option>
                    <option value="patient">Registered Patients</option>
                </select>
            </div>

            {/* Users Table */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <Spinner size="lg" />
                </div>
            ) : users.length === 0 ? (
                <div className="card p-12 text-center bg-white">
                    <Users className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-slate-800 mb-1">
                        No Users Found
                    </h3>
                    <p className="text-xs text-slate-500 max-w-md mx-auto">
                        {search || roleFilter
                            ? "No accounts matched your filter criteria."
                            : "No user accounts are registered on the platform."}
                    </p>
                </div>
            ) : (
                <div className="card bg-white border border-slate-100 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-3.5">User Identity</th>
                                    <th className="px-6 py-3.5">System Role</th>
                                    <th className="px-6 py-3.5">Phone</th>
                                    <th className="px-6 py-3.5">Registered</th>
                                    <th className="px-6 py-3.5">Status</th>
                                    <th className="px-6 py-3.5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                                {users.map((user) => (
                                    <tr key={user._id} className="hover:bg-slate-50/60 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-3">
                                                <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-primary-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-sm flex-shrink-0">
                                                    {getInitials(user.name)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900 leading-tight">
                                                        {user.name}
                                                    </p>
                                                    <p className="text-[11px] text-slate-400 mt-0.5">
                                                        {user.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`badge ${getRoleBadge(user.role)} text-[10px] uppercase tracking-wider`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500 font-medium">
                                            {user.phone || "-"}
                                        </td>
                                        <td className="px-6 py-4 text-slate-500 font-medium">
                                            {formatDate(user.createdAt)}
                                        </td>
                                        <td className="px-6 py-4">
                                            {user.isActive ? (
                                                <span className="badge badge-green text-[10px]">
                                                    <CheckCircle2 className="h-3 w-3 mr-1" />
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="badge badge-red text-[10px]">
                                                    <XCircle className="h-3 w-3 mr-1" />
                                                    Inactive
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end space-x-1.5">
                                                <button
                                                    onClick={() => handleToggleActive(user)}
                                                    className={`p-1.5 rounded-lg text-xs font-semibold transition-colors ${
                                                        user.isActive
                                                            ? "text-rose-600 hover:bg-rose-50"
                                                            : "text-emerald-600 hover:bg-emerald-50"
                                                    }`}
                                                    title={user.isActive ? "Deactivate User" : "Activate User"}
                                                >
                                                    {user.isActive ? (
                                                        <XCircle className="h-4 w-4" />
                                                    ) : (
                                                        <CheckCircle2 className="h-4 w-4" />
                                                    )}
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(user)}
                                                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                                                    title="Delete Account"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UsersPage;
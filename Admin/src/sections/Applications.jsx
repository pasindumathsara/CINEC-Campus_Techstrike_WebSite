import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, X, User, Mail, Phone, Calendar, Briefcase, MessageSquare } from 'lucide-react';

const Applications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchApplications = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/applications');
            const data = await res.json();
            if (data.success) {
                setApplications(data.data);
            }
        } catch (error) {
            console.error("Error fetching applications:", error);
            alert("Error fetching applications. Check console for details.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            const res = await fetch(`http://localhost:5000/api/applications/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            const data = await res.json();
            if (data.success) {
                alert(`Application ${status} successfully!`);
                fetchApplications();
            }
        } catch (error) {
            console.error("Error updating application status:", error);
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-400">Loading applications...</div>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Join Applications</h1>
            <div className="grid grid-cols-1 gap-6">
                {applications.length === 0 ? (
                    <div className="bg-white p-8 rounded-xl shadow-sm text-center text-gray-500">
                        No applications found.
                    </div>
                ) : (
                    applications.map((app) => (
                        <motion.div
                            key={app._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                        >
                            <div className="flex-1 space-y-2">
                                <div className="flex items-center gap-2">
                                    <User size={18} className="text-blue-500" />
                                    <h3 className="text-lg font-semibold text-gray-800">{app.name}</h3>
                                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${app.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                        app.status === 'approved' ? 'bg-green-100 text-green-700' :
                                            'bg-red-100 text-red-700'
                                        }`}>
                                        {app.status.toUpperCase()}
                                    </span>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-1 text-sm text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <Mail size={14} /> {app.email}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Phone size={14} /> {app.phone}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Briefcase size={14} /> {app.subPillar}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar size={14} /> {app.faculty} ({app.year})
                                    </div>
                                </div>
                                <div className="mt-3 p-3 bg-gray-50 rounded-lg text-sm text-gray-700 flex gap-2">
                                    <MessageSquare size={16} className="shrink-0 mt-0.5 text-gray-400" />
                                    <p><strong>Reason:</strong> {app.reason}</p>
                                </div>
                            </div>

                            {app.status === 'pending' && (
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => updateStatus(app._id, 'approved')}
                                        className="p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors border border-green-200"
                                        title="Approve"
                                    >
                                        <Check size={20} />
                                    </button>
                                    <button
                                        onClick={() => updateStatus(app._id, 'rejected')}
                                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors border border-red-200"
                                        title="Reject"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Applications;

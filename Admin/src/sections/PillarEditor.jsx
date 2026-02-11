import React, { useState, useEffect } from "react";
import { Upload, Save, X, Globe, Linkedin, MessageSquare, Info } from "lucide-react";

const API_URL = "http://localhost:5000/api/subpillars";
const BASE_URL = "http://localhost:5000";

const PillarEditor = ({ pillarName, goBack }) => {
    const [pillar, setPillar] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);
    const [formData, setFormData] = useState({
        description: "",
        headName: "",
        headRole: "",
        headBio: "",
        headLinkedin: "",
        pillarMessage: ""
    });
    const [photo, setPhoto] = useState(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        fetchPillar();
    }, [pillarName]);

    const fetchPillar = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${API_URL}/${encodeURIComponent(pillarName)}`);
            const data = await res.json();
            if (data.success) {
                setPillar(data.data);
                setFormData({
                    description: data.data.description || "",
                    headName: data.data.headName || "",
                    headRole: data.data.headRole || "",
                    headBio: data.data.headBio || "",
                    headLinkedin: data.data.headLinkedin || "",
                    pillarMessage: data.data.pillarMessage || ""
                });
                if (data.data.headPhoto) {
                    setPreview(`${BASE_URL}/${data.data.headPhoto}`);
                }
            }
        } catch (error) {
            console.error("Error fetching pillar:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPhoto(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage(null);

        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        if (photo) {
            data.append("headPhoto", photo);
        }

        try {
            const res = await fetch(`${API_URL}/${pillar._id}`, {
                method: "PUT",
                body: data
            });
            const result = await res.json();
            if (result.success) {
                setMessage({ type: "success", text: "Pillar details updated successfully!" });
                setPillar(result.data);
            } else {
                setMessage({ type: "error", text: result.message || "Update failed" });
            }
        } catch (error) {
            setMessage({ type: "error", text: "Network error occurred" });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-10 text-center text-white/50">Loading editor...</div>;
    if (!pillar) return <div className="p-10 text-center text-white/50">Pillar not found</div>;

    return (
        <div className="bg-[#0f172a] min-h-screen p-6 lg:p-10 text-[#e6eef8]">
            <div className="max-w-4xl mx-auto space-y-8">
                <header className="flex justify-between items-center bg-white/5 p-6 rounded-2xl border border-white/10">
                    <div>
                        <h1 className="text-3xl font-bold text-[#b8daf3]">{pillar.name}</h1>
                        <p className="text-[#94a3b8]">Manage pillar content and leadership details</p>
                    </div>
                    <button onClick={goBack} className="p-2 hover:bg-white/10 rounded-full transition-all">
                        <X size={24} />
                    </button>
                </header>

                {message && (
                    <div className={`p-4 rounded-xl text-center ${message.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* General Section */}
                    <div className="bg-[#0b1220] rounded-3xl p-8 border border-white/5 shadow-xl space-y-6">
                        <div className="flex items-center gap-2 text-blue-400 font-bold mb-2">
                            <Info size={18} /> <span>General Content</span>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-[#94a3b8]">Short Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                rows="2"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-[#94a3b8]">Message from Pillar Head</label>
                            <textarea
                                name="pillarMessage"
                                value={formData.pillarMessage}
                                onChange={handleInputChange}
                                rows="4"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                    </div>

                    {/* Head Details Section */}
                    <div className="bg-[#0b1220] rounded-3xl p-8 border border-white/5 shadow-xl space-y-8">
                        <div className="flex items-center gap-2 text-blue-400 font-bold mb-2">
                            <Globe size={18} /> <span>Pillar Head Details</span>
                        </div>

                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="w-40 h-40 flex-shrink-0 relative group">
                                <div className="w-full h-full rounded-2xl overflow-hidden bg-white/5 border-2 border-white/10 flex items-center justify-center">
                                    {preview ? (
                                        <img src={preview} className="w-full h-full object-cover" alt="Head" />
                                    ) : (
                                        <Upload size={32} className="text-white/20" />
                                    )}
                                </div>
                                <input
                                    type="file"
                                    onChange={handlePhotoChange}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                    accept="image/*"
                                />
                                <div className="absolute -bottom-2 -right-2 bg-blue-600 p-2 rounded-lg shadow-lg">
                                    <Upload size={14} className="text-white" />
                                </div>
                            </div>

                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-[#94a3b8]">Head Name</label>
                                    <input
                                        name="headName"
                                        value={formData.headName}
                                        onChange={handleInputChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500 outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-[#94a3b8]">Head Role</label>
                                    <input
                                        name="headRole"
                                        value={formData.headRole}
                                        onChange={handleInputChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500 outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2 col-span-2">
                                    <label className="text-sm font-semibold text-[#94a3b8] flex items-center gap-2">
                                        <Linkedin size={14} /> Linkedin URL
                                    </label>
                                    <input
                                        name="headLinkedin"
                                        value={formData.headLinkedin}
                                        onChange={handleInputChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500 outline-none transition-all"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-[#94a3b8]">Head Bio</label>
                            <textarea
                                name="headBio"
                                value={formData.headBio}
                                onChange={handleInputChange}
                                rows="3"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end pr-2">
                        <button
                            type="submit"
                            disabled={saving}
                            className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all transform active:scale-95 shadow-xl shadow-blue-600/20"
                        >
                            {saving ? "Saving Changes..." : <><Save size={20} /> Update Pillar</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PillarEditor;

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit2, Trash2, X, Upload, Save, ChevronLeft } from "lucide-react";

const API_URL = "http://localhost:5000/api/board";
const BASE_URL = "http://localhost:5000";

const sections = [
  "Executive Board - Incharge Lecturer",
  "Executive Board",
  "Pillar Heads"
];

const Board_Members = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [message, setMessage] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    position: "",
    section: sections[0],
    roleColor: "#3b82f6",
    order: 0,
    image: null
  });

  const [preview, setPreview] = useState(null);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      if (data.success) {
        setMembers(data.data);
      }
    } catch (error) {
      console.error("Error fetching members:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    const data = new FormData();
    data.append("name", formData.name);
    data.append("position", formData.position);
    data.append("section", formData.section);
    data.append("roleColor", formData.roleColor);
    data.append("order", formData.order);
    if (formData.image) {
      data.append("image", formData.image);
    }

    try {
      const url = editingMember ? `${API_URL}/${editingMember._id}` : API_URL;
      const method = editingMember ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        body: data
      });

      const result = await res.json();
      if (result.success) {
        setMessage({ type: "success", text: `Member ${editingMember ? "updated" : "added"} successfully!` });
        setIsModalOpen(false);
        setEditingMember(null);
        resetForm();
        fetchMembers();
      } else {
        setMessage({ type: "error", text: result.message || "Something went wrong" });
      }
    } catch (error) {
      setMessage({ type: "error", text: "Network error occurred" });
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      position: "",
      section: sections[0],
      roleColor: "#3b82f6",
      order: 0,
      image: null
    });
    setPreview(null);
    setEditingMember(null);
  };

  const handleEdit = (member) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      position: member.position,
      section: member.section,
      roleColor: member.roleColor || "#3b82f6",
      order: member.order || 0,
      image: null
    });
    setPreview(member.image ? `${BASE_URL}/${member.image}` : null);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this member?")) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: "Member deleted successfully!" });
        fetchMembers();
      }
    } catch (error) {
      console.error("Error deleting member:", error);
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    return `${BASE_URL}/${imagePath.replace(/\\/g, "/")}`;
  };

  // Replicate Client Design Card in Admin
  const MemberCard = ({ member }) => (
    <div
      className="relative bg-[#0b1220] rounded-[20px] p-[30px] text-center border border-white/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] group"
      style={{ '--role-color': member.roleColor || '#3b82f6' }}
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--role-color)] opacity-50 group-hover:opacity-100 group-hover:shadow-[0_0_20px_var(--role-color)] transition-all duration-300"></div>

      <div className="flex justify-end gap-2 absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={() => handleEdit(member)} className="p-1.5 bg-blue-500/20 text-blue-400 rounded-full hover:bg-blue-500 hover:text-white transition-all">
          <Edit2 size={14} />
        </button>
        <button onClick={() => handleDelete(member._id)} className="p-1.5 bg-red-500/20 text-red-400 rounded-full hover:bg-red-500 hover:text-white transition-all">
          <Trash2 size={14} />
        </button>
      </div>

      <div className="w-[140px] h-[140px] mx-auto mb-6 relative">
        <img
          src={getImageUrl(member.image) || "/logo_rm.png"}
          alt={member.name}
          className="w-full h-full rounded-full object-cover border-4 border-white/5 group-hover:border-[var(--role-color)] group-hover:scale-105 transition-all duration-300"
          onError={(e) => { e.target.src = "/logo_rm.png"; }}
        />
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold text-white">{member.name}</h3>
        <div
          className="text-sm font-semibold uppercase tracking-wider"
          style={{ color: member.roleColor || '#3b82f6' }}
        >
          {member.position}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0f172a] text-[#e6eef8] p-6 lg:p-10 font-sans">
      {/* Header section matches client style */}
      <header className="mb-12 text-center py-10 rounded-2xl bg-gradient-to-b from-[#0b1833cc] to-[#08142e/90] border-b border-white/5 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-5xl font-serif font-bold mb-4 text-[#b8daf3]">Board Members Management</h1>
          <p className="text-lg text-[#94a3b8] max-w-2xl mx-auto">Maintain and update the leadership team of Techstrike Club.</p>
        </div>

        <button
          onClick={() => { resetForm(); setIsModalOpen(true); }}
          className="mt-8 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold flex items-center gap-2 mx-auto transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-600/20"
        >
          <Plus size={20} /> Add New Member
        </button>
      </header>

      {message && (
        <div className={`mb-6 p-4 rounded-xl text-center max-w-xl mx-auto ${message.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
          {message.text}
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4"></div>
          <p className="text-[#94a3b8]">Loading board structure...</p>
        </div>
      ) : (
        <div className="max-w-[1200px] mx-auto space-y-16">
          {sections.map(sectionName => {
            const sectionMembers = members.filter(m => m.section === sectionName);
            return (
              <section key={sectionName} className="space-y-8">
                <div className="inline-block border-b-2 border-white/5 pb-2">
                  <h2 className="text-3xl font-bold text-white">{sectionName}</h2>
                </div>

                {sectionMembers.length === 0 ? (
                  <div className="py-10 text-center bg-white/5 rounded-2xl border border-dashed border-white/10 text-[#94a3b8]">
                    No members added to this section yet.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {sectionMembers.map(member => (
                      <MemberCard key={member._id} member={member} />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* Modal for Add/Edit */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-[#0f172a]/80 backdrop-blur-sm"
            ></motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-[#0b1220] border border-white/10 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden relative"
            >
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                <h3 className="text-xl font-bold">{editingMember ? "Edit Member" : "Add New Member"}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-[#94a3b8] hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[80vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <label className="text-sm font-semibold text-[#94a3b8]">Name</label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter name"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <label className="text-sm font-semibold text-[#94a3b8]">Position</label>
                    <input
                      name="position"
                      value={formData.position}
                      onChange={handleInputChange}
                      placeholder="e.g. Director"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <label className="text-sm font-semibold text-[#94a3b8]">Section</label>
                    <select
                      name="section"
                      value={formData.section}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-all"
                    >
                      {sections.map(s => <option key={s} value={s} className="bg-[#0b1220]">{s}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <label className="text-sm font-semibold text-[#94a3b8]">Role Accent Color</label>
                    <div className="flex gap-3 items-center">
                      <input
                        type="color"
                        name="roleColor"
                        value={formData.roleColor}
                        onChange={handleInputChange}
                        className="w-12 h-12 rounded-lg bg-transparent border-none cursor-pointer"
                      />
                      <input
                        value={formData.roleColor}
                        readOnly
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <label className="text-sm font-semibold text-[#94a3b8]">Display Order</label>
                    <input
                      type="number"
                      name="order"
                      value={formData.order}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-semibold text-[#94a3b8]">Profile Image</label>
                  <div className="flex items-center gap-6 p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="w-24 h-24 rounded-full overflow-hidden bg-[#0f172a] flex-shrink-0 border-2 border-white/10">
                      {preview ? (
                        <img src={preview} className="w-full h-full object-cover" alt="Preview" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/20">
                          <Upload size={32} />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 space-y-2">
                      <p className="text-xs text-[#94a3b8]">Upload a professional photo (Square ratio recommended)</p>
                      <input
                        type="file"
                        onChange={handleImageChange}
                        accept="image/*"
                        className="text-xs file:bg-blue-600 file:text-white file:border-none file:px-4 file:py-2 file:rounded-lg file:mr-4 file:cursor-pointer hover:file:bg-blue-500 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 pt-4 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold flex items-center gap-2 transition-all"
                  >
                    <Save size={18} /> {editingMember ? "Save Changes" : "Add Member"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Board_Members;

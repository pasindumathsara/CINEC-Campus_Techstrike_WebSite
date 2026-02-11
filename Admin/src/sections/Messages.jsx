import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, User, Clock, MessageCircle, MailOpen } from 'lucide-react';

const Messages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMessages = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/messages');
            const data = await res.json();
            if (data.success) {
                setMessages(data.data);
            }
        } catch (error) {
            console.error("Error fetching messages:", error);
            alert("Error fetching messages. Check console for details.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    const markAsRead = async (id) => {
        try {
            const res = await fetch(`http://localhost:5000/api/messages/${id}/read`, {
                method: 'PATCH'
            });
            const data = await res.json();
            if (data.success) {
                fetchMessages();
            }
        } catch (error) {
            console.error("Error marking message as read:", error);
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-400">Loading messages...</div>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Messages from Contact Form</h1>
            <div className="grid grid-cols-1 gap-4">
                {messages.length === 0 ? (
                    <div className="bg-white p-8 rounded-xl shadow-sm text-center text-gray-500">
                        No messages found.
                    </div>
                ) : (
                    messages.map((msg) => (
                        <motion.div
                            key={msg._id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`p-6 rounded-xl shadow-sm border transition-all ${msg.read ? 'bg-gray-50 border-gray-100 opacity-80' : 'bg-white border-blue-100 shadow-blue-500/5'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <User size={16} className="text-blue-500" />
                                        <h3 className="font-semibold text-gray-800">{msg.name}</h3>
                                        {!msg.read && <span className="bg-blue-500 w-2 h-2 rounded-full"></span>}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Mail size={14} /> {msg.email}
                                    </div>
                                </div>
                                <div className="text-xs text-gray-400 flex items-center gap-1">
                                    <Clock size={12} /> {new Date(msg.createdAt).toLocaleString()}
                                </div>
                            </div>

                            <div className="p-4 bg-white/50 rounded-lg border border-gray-100 text-gray-700 text-sm mb-4">
                                <div className="flex gap-2">
                                    <MessageCircle size={16} className="text-gray-400 shrink-0 mt-0.5" />
                                    <p className="whitespace-pre-wrap">{msg.message}</p>
                                </div>
                            </div>

                            {!msg.read && (
                                <button
                                    onClick={() => markAsRead(msg._id)}
                                    className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                                >
                                    <MailOpen size={16} /> Mark as Read
                                </button>
                            )}
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Messages;

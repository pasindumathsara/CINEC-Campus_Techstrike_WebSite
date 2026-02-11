import React, { useState, useEffect } from 'react';
import NavBar from '../NavBar';
import '../Styles/BoardMembers.css';
import placeholderImg from '../../Assets/logo_rm.png'; // Fallback image

const BoardMembers = () => {
    const [boardData, setBoardData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBoardMembers = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/board");
                const data = await res.json();
                if (data.success) {
                    // Group members by section
                    const grouped = data.data.reduce((acc, member) => {
                        const section = acc.find(s => s.section === member.section);
                        if (section) {
                            section.members.push(member);
                        } else {
                            acc.push({ section: member.section, members: [member] });
                        }
                        return acc;
                    }, []);

                    // Maintain a specific section order if needed
                    const orderMap = {
                        "Executive Board - Incharge Lecturer": 1,
                        "Executive Board": 2,
                        "Pillar Heads": 3
                    };

                    grouped.sort((a, b) => (orderMap[a.section] || 99) - (orderMap[b.section] || 99));

                    setBoardData(grouped);
                }
            } catch (error) {
                console.error("Error fetching board members:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchBoardMembers();
    }, []);

    const getImageUrl = (imagePath) => {
        if (!imagePath) return placeholderImg;
        if (imagePath.startsWith("http")) return imagePath;
        return `http://localhost:5000/${imagePath.replace(/\\/g, "/")}`;
    };

    return (
        <div className="board-page">
            <NavBar />

            <header className="board-header">
                <h1 className="board-title">Board Members 2025 / 2026</h1>
                <p className="board-subtitle">Meet the leadership team driving Techstrike Club forward.</p>
            </header>

            <main className="board-content">
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '40px' }}>Loading board members...</div>
                ) : boardData.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px' }}>No board members found.</div>
                ) : (
                    boardData.map((section, index) => (
                        <section key={index} className="board-section">
                            <h2 className="section-title">{section.section}</h2>
                            <div className="members-grid">
                                {section.members.map((member, idx) => (
                                    <div
                                        key={idx}
                                        className="member-card"
                                        style={{ '--role-color': member.roleColor || 'var(--accent)' }}
                                    >
                                        <div className="member-photo-container">
                                            <img
                                                src={getImageUrl(member.image)}
                                                alt={member.name}
                                                className="member-photo"
                                                onError={(e) => { e.target.src = placeholderImg; }}
                                            />
                                        </div>
                                        <div className="member-info">
                                            <h3 className="member-name">{member.name}</h3>
                                            <div className="member-position">{member.position}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))
                )}
            </main>
        </div>
    );
};

export default BoardMembers;

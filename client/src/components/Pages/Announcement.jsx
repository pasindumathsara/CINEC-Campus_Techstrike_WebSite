import React, { useState, useEffect } from 'react';
import '../Styles/Announcement.css';
import NavBar from '../NavBar';

const Announcement = () => {
  // ----------------------------
  // States
  // ----------------------------
  const [announcements, setAnnouncements] = useState([]);
  const [categories, setCategories] = useState(["All Announcements"]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Announcements');

  // ----------------------------
  // Fetch Data
  // ----------------------------
  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/announcements");
        const data = await res.json();
        if (data.success) {
          setAnnouncements(data.data);
          // Extract categories dynamically
          const uniqueCategories = ["All Announcements", ...new Set(data.data.map(a => a.category))];
          setCategories(uniqueCategories);
        }
      } catch (error) {
        console.error("Error fetching announcements:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnnouncements();
  }, []);

  // ----------------------------
  // Filter Announcements
  // ----------------------------
  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.author.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'All Announcements' ||
      announcement.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // ----------------------------
  // Helper Functions
  // ----------------------------
  const getCategoryColor = (category) => {
    switch (category) {
      case 'COMPETITIONS': return '#04284eff';
      case 'EVENTS': return '#04284eff';
      case 'WORKSHOPS': return '#04284eff';
      case 'MEETINGS': return '#04284eff';
      default: return '#04284eff';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatEventDateTime = (announcement) => {
    if (announcement.eventDate && announcement.eventTime) {
      // Construct date-time simply for display, or better formatting
      return `${announcement.eventDate} at ${announcement.eventTime}`;
    } else if (announcement.eventDate) {
      return new Date(announcement.eventDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } else {
      return formatDate(announcement.createdAt);
    }
  };

  const getDateLabel = (announcement) => {
    return announcement.eventDate ? ' Event Date:' : ' Posted:';
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    return `http://localhost:5000/${imagePath.replace(/\\/g, "/")}`;
  };

  // ----------------------------
  // JSX Return
  // ----------------------------
  return (
    <div className="announcement-page">
      <NavBar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-left">
            <h2>Club Announcements</h2>
            <p>Stay updated with the latest news and events from Techstrike Club</p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="filter-section">
        <div className="filter-content">
          <div className="filter-left">
            <label htmlFor="category-filter">Filter by Category:</label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="category-dropdown"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="filter-center">
            <input
              id="search-input"
              type="text"
              placeholder="Search announcements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      </section>

      {/* Results Count */}
      <div className="results-count">
        <p>Showing {filteredAnnouncements.length} of {announcements.length} announcements</p>
      </div>

      {/* Announcements List */}
      <section className="announcements-section">
        {loading ? (
          <div className="loading-state">Loading announcements...</div>
        ) : filteredAnnouncements.length === 0 ? (
          <div className="no-announcements">
            <div className="no-announcements-content">
              <h3>No announcements found</h3>
              <p>
                {searchTerm || selectedCategory !== 'All Announcements'
                  ? 'Try adjusting your search or filter criteria.'
                  : 'Check back later for new announcements!'
                }
              </p>
            </div>
          </div>
        ) : (
          <div className="announcements-list">
            {filteredAnnouncements.map((announcement) => (
              <article key={announcement._id} className="announcement-card">
                {announcement.important && (
                  <div className="important-flag">⭐ Important</div>
                )}

                <div className="announcement-main">
                  <div className="announcement-content">
                    <div className="announcement-meta">
                      <span className="category-badge" style={{ backgroundColor: getCategoryColor(announcement.category) }}>
                        {announcement.category}
                      </span>

                    </div>

                    <h3 className="announcement-title">{announcement.title}</h3>
                    <div className="announcement-author">By {announcement.author}</div>
                    <p className="announcement-description">{announcement.description}</p>

                    <div className="announcement-footer">
                      <div className="announcement-date" data-event={announcement.eventDate ? "true" : "false"}>
                        {getDateLabel(announcement)} {formatEventDateTime(announcement)}
                      </div>
                    </div>
                  </div>

                  {announcement.image && (
                    <div className="announcement-image">
                      <img src={getImageUrl(announcement.image)} alt={announcement.title} />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Announcement;

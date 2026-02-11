import React, { useState, useEffect } from 'react';
import './AddAnnouncement.css';

const AddAnnouncement = () => {
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard', 'addForm', or 'editForm'
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null); // Track which announcement is being edited
  const [categories, setCategories] = useState([
    'COMPETITIONS',
    'EVENTS',
    'WORKSHOPS',
    'MEETINGS',
    'ANNOUNCEMENTS',
    'NEWS'
  ]);
  
  // Form data for adding new announcement
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    author: '',
    category: 'COMPETITIONS',
    priority: 'MEDIUM',
    image: null,
    important: false,
    eventDate: '',
    eventTime: ''
  });

  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  // Navigation functions


  const priorities = [
    'HIGH',
    'MEDIUM',
    'LOW'
  ];

  const fetchCategories = async () => {
    try {
      console.log('Fetching categories from /api/categories...');
    const response = await fetch('http://localhost:5000/api/categories');

      const data = await response.json();
      
      if (data.success) {
        console.log('Categories received:', data.data);
        setCategories(data.data);
      } else {
        console.error('Failed to fetch categories');
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  // Fetch announcements when component mounts
  useEffect(() => {
    fetchCategories(); // Fetch categories on component mount
    if (currentView === 'dashboard') {
      fetchAnnouncements();
    }
  }, [currentView]);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
     const response = await fetch('http://localhost:5000/api/announcements');

      const data = await response.json();
      
      if (data.success) {
        setAnnouncements(data.data);
      }
    } catch (error) {
      console.error('Error fetching announcements:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          image: 'Image size should be less than 5MB'
        }));
        return;
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({
          ...prev,
          image: 'Please select a valid image file'
        }));
        return;
      }
      
      setFormData(prev => ({
        ...prev,
        image: file
      }));
      setErrors(prev => ({
        ...prev,
        image: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters long';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters long';
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const submitData = new FormData();
      submitData.append('title', formData.title);
      submitData.append('description', formData.description);
      submitData.append('author', formData.author);
      submitData.append('category', formData.category);
      submitData.append('priority', formData.priority);
      submitData.append('important', formData.important);
      submitData.append('eventDate', formData.eventDate);
      submitData.append('eventTime', formData.eventTime);
      
      if (formData.image) {
        submitData.append('image', formData.image);
      }

      const isEditing = editingId !== null;
      const url = isEditing 
        ? `http://localhost:5000/api/announcements/${editingId}`
        : 'http://localhost:5000/api/announcements';
      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        body: submitData,
      });

      const result = await response.json();

      if (response.ok) {
        const successMessage = isEditing 
          ? 'Announcement updated successfully!' 
          : 'Announcement created successfully!';
        setMessage(successMessage);
        
        // Reset form and editing state
        resetForm();
        
        // Redirect back to dashboard after 2 seconds
        setTimeout(() => {
          setCurrentView('dashboard');
          setMessage('');
          fetchAnnouncements(); // Refresh the announcements list
        }, 2000);
      } else {
        const errorMessage = isEditing 
          ? `Error: ${result.message || 'Failed to update announcement'}`
          : `Error: ${result.message || 'Failed to create announcement'}`;
        setMessage(errorMessage);
      }
    } catch (error) {
      console.error('Error submitting announcement:', error);
      setMessage('Error: Network error. Please check if the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      author: '',
      category: 'COMPETITIONS',
      priority: 'MEDIUM',
      image: null,
      important: false,
      eventDate: '',
      eventTime: ''
    });
    setErrors({});
    setMessage('');
    setEditingId(null);
    const fileInput = document.getElementById('image-input');
    if (fileInput) fileInput.value = '';
  };

  const editAnnouncement = (announcement) => {
    // Set form data with announcement values
    setFormData({
      title: announcement.title,
      description: announcement.description,
      author: announcement.author,
      category: announcement.category,
      priority: announcement.priority,
      image: null, // Reset image, user can upload new one if needed
      important: announcement.important,
      eventDate: announcement.eventDate || '',
      eventTime: announcement.eventTime || ''
    });
    setEditingId(announcement._id);
    setCurrentView('editForm');
    setErrors({});
    setMessage('');
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH': return '#dc3545';
      case 'MEDIUM': return '#ffc107';
      case 'LOW': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'COMPETITIONS': return '#007bff';
      case 'EVENTS': return '#28a745';
      case 'WORKSHOPS': return '#17a2b8';
      case 'MEETINGS': return '#6f42c1';
      case 'ANNOUNCEMENTS': return '#fd7e14';
      case 'NEWS': return '#20c997';
      default: return '#6c757d';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const deleteAnnouncement = async (id) => {
    if (!window.confirm('Are you sure you want to delete this announcement?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/announcements/${id}`, {

        method: 'DELETE',
      });

      if (response.ok) {
        setAnnouncements(announcements.filter(announcement => announcement._id !== id));
        setMessage('Announcement deleted successfully!');
      } else {
        setMessage('Error deleting announcement');
      }
    } catch (error) {
      console.error('Error deleting announcement:', error);
      setMessage('Error deleting announcement');
    }
  };

  // Dashboard View
  const renderDashboard = () => (
    <div className="admin-dashboard">
      {/* Top Navigation Header */}
      <div className="top-nav-header">
        <div className="nav-content">
          <h1 className="nav-title">Techstrike Club</h1>
          <div className="nav-buttons">
         
            <button className="nav-btn admin-btn">
              ⚙️ Admin Panel
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="admin-header">
        <div className="header-content">
          <h1>Announcement Management</h1>
          <div className="header-buttons">
            <button 
              className="header-btn add-btn"
              onClick={() => setCurrentView('addForm')}
            >
              ➕ Add New Announcement
            </button>
            <button className="header-btn cleanup-btn">
              🗑️ Manual Cleanup
            </button>
            <button className="header-btn debug-btn">
              🔧 Test Debug
            </button>
          </div>
        </div>
      </div>

      {/* Announcements Table */}
      <div className="admin-content">
        <div className="table-header">
          <div className="table-header-left">
            <h2>All Announcements ({announcements.length})</h2>
            <div className="filter-section">
              <span className="filter-label">Filter by Category:</span>
              <select className="filter-select">
                <option value="">All Announcements</option>
                <option value="COMPETITIONS">Competitions</option>
                <option value="EVENTS">Events</option>
                <option value="WORKSHOPS">Workshops</option>
                <option value="MEETINGS">Meetings</option>
                <option value="ANNOUNCEMENTS">Announcements</option>
                <option value="NEWS">News</option>
              </select>
            </div>
            <div className="search-section">
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search announcements..."
              />
            </div>
          </div>
          <div className="table-header-right">
            <button 
              className="refresh-btn"
              onClick={fetchAnnouncements}
              disabled={loading}
            >
              🔄 Refresh
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading announcements...</div>
        ) : (
          <div className="announcements-table">
            <table>
              <thead>
                <tr>
                  <th>TITLE</th>
                  <th>AUTHOR</th>
                  <th>CATEGORY</th>
                  <th>PRIORITY</th>
                  <th>IMAGE</th>
                  <th>CREATED</th>
                  <th>IMPORTANT</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {announcements.map((announcement) => (
                  <tr key={announcement._id}>
                    <td>
                      <div className="title-cell">
                        <strong>{announcement.title}</strong>
                        <p>{announcement.description.substring(0, 100)}...</p>
                      </div>
                    </td>
                    <td>{announcement.author}</td>
                    <td>
                      <span 
                        className="category-badge" 
                        style={{ backgroundColor: getCategoryColor(announcement.category) }}
                      >
                        {announcement.category}
                      </span>
                    </td>
                    <td>
                      <span 
                        className="priority-badge"
                        style={{ backgroundColor: getPriorityColor(announcement.priority) }}
                      >
                        {announcement.priority}
                      </span>
                    </td>
                    <td>
                      {announcement.image ? (
                        <img 
                          src={announcement.image.startsWith('/uploads') 
                            ? `http://localhost:5000${announcement.image}` 
                            : announcement.image} 
                          alt="Announcement" 
                          className="table-image"
                        />
                      ) : (
                        <span className="no-image">No Image</span>
                      )}
                    </td>
                    <td>{formatDate(announcement.createdAt)}</td>
                    <td>
                      {announcement.important ? (
                        <span className="important-star">⭐</span>
                      ) : (
                        <span className="not-important">-</span>
                      )}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="edit-btn"
                          onClick={() => editAnnouncement(announcement)}
                          title="Edit announcement"
                        >
                          ✏️
                        </button>
                        <button 
                          className="delete-btn"
                          onClick={() => deleteAnnouncement(announcement._id)}
                          title="Delete announcement"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );

  // Add Form View (also handles editing)
  const renderAddForm = () => {
    const isEditing = editingId !== null;
    return (
    <div className="add-announcement-container">
      {/* Top Navigation Header */}
      <div className="top-nav-header">
        <div className="nav-content">
          <h1 className="nav-title">Techstrike Club</h1>
          <div className="nav-buttons">
          
            <button className="nav-btn admin-btn">
              ⚙️ Admin Panel
            </button>
          </div>
        </div>
      </div>

      <div className="add-announcement-header">
        <div className="header-left">
          <button 
            className="back-btn"
            onClick={() => {
              setCurrentView('dashboard');
              resetForm();
            }}
          >
            ← Back to Dashboard
          </button>
        </div>
        <div className="header-center">
          <h1>{isEditing ? 'Edit Announcement' : 'Create New Announcement'}</h1>
          <p>{isEditing ? 'Update the announcement details' : 'Add a new announcement for the TechStrike Club'}</p>
        </div>
        <div className="header-right">
          {/* View button removed */}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="add-announcement-form">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter announcement title"
            className={errors.title ? 'error' : ''}
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter detailed description of the announcement"
            rows="6"
            className={errors.description ? 'error' : ''}
          />
          {errors.description && <span className="error-message">{errors.description}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Enter author name"
              className={errors.author ? 'error' : ''}
            />
            {errors.author && <span className="error-message">{errors.author}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              {priorities.map(priority => (
                <option key={priority} value={priority}>{priority}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="image">Image</label>
            <input
              type="file"
              id="image-input"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
            />
            {errors.image && <span className="error-message">{errors.image}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="eventDate">Event Date</label>
            <input
              type="date"
              id="eventDate"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
              placeholder="Select event date"
            />
          </div>

          <div className="form-group">
            <label htmlFor="eventTime">Event Time</label>
            <input
              type="time"
              id="eventTime"
              name="eventTime"
              value={formData.eventTime}
              onChange={handleChange}
              placeholder="Select event time"
            />
          </div>
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="important"
              checked={formData.important}
              onChange={handleChange}
            />
            <span className="checkmark"></span>
            Mark as Important
          </label>
        </div>

        {message && (
          <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}

        <div className="form-actions">
          <button
            type="button"
            onClick={handleReset}
            className="btn btn-secondary"
            disabled={loading}
          >
            Reset
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading 
              ? (isEditing ? 'Updating...' : 'Creating...') 
              : (isEditing ? 'Update Announcement' : 'Create Announcement')
            }
          </button>
        </div>
      </form>
    </div>
    );
  };

  return (
    <div className="admin-panel">
      {currentView === 'dashboard' ? renderDashboard() : renderAddForm()}
    </div>
  );
};

export default AddAnnouncement;

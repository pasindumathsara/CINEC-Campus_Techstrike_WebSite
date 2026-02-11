# 🚀 TechStrike Club - Complete Announcement Management System

## 📋 Table of Contents
1. [Project Structure](#project-structure)
2. [Installation](#installation)
3. [Frontend Code](#frontend-code)
4. [Backend Code](#backend-code)
5. [Configuration Files](#configuration-files)
6. [Running the Application](#running-the-application)

---

## 📁 Project Structure
```
Techstrike_WebSite/
├── package.json                    # Root package.json (unified)
├── README.md                       # This file
├── client/
│   ├── package.json                # Client dependencies
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js                  # Main App component
│       ├── App.css                 # App styles
│       ├── index.js                # React entry point
│       ├── index.css               # Global styles
│       └── pages/
│           ├── AddAnnouncement.js      # Add announcement form
│           ├── AddAnnouncement.css     # Form styles
│           ├── AnnouncementsList.js    # View announcements
│           ├── AnnouncementsList.css   # List styles
│           ├── AnnouncementManager.js  # Navigation component
│           └── AnnouncementManager.css # Navigation styles
└── server/
    ├── package.json                # Server dependencies
    ├── index.js                    # Express server
    ├── .env                        # Environment variables
    └── uploads/                    # Image upload directory
```

---

## 🛠️ Installation

### One-Command Setup
```bash
# Install root dependencies
npm install

# Install all client and server dependencies
npm run install-all
```

### Manual Setup
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

---

## 🎨 Frontend Code

### 1. **client/package.json**
```json
{
  "name": "techstrike-client",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "react-scripts": "5.0.1",
    "web-vitals": "^5.0.3"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  },
  "proxy": "http://localhost:5000"
}
```

### 2. **client/src/App.js**
```javascript
import './App.css';
import AnnouncementManager from './pages/AnnouncementManager';

function App() {
  return (
    <div className="App">
      <AnnouncementManager />
    </div>
  );
}

export default App;
```

### 3. **client/src/App.css**
```css
.App {
  text-align: center;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.App-logo {
  height: 40vmin;
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .App-logo {
    animation: App-logo-spin infinite 20s linear;
  }
}

.App-header {
  background-color: #282c34;
  padding: 20px;
  color: white;
}

.App-link {
  color: #61dafb;
}

@keyframes App-logo-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
```

### 4. **client/src/index.js**
```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();
```

### 5. **client/src/index.css**
```css
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #f8f9fa;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
    monospace;
}

* {
  box-sizing: border-box;
}
```

### 6. **client/src/pages/AnnouncementManager.js**
```javascript
import React, { useState } from 'react';
import AddAnnouncement from './AddAnnouncement';
import AnnouncementsList from './AnnouncementsList';
import './AnnouncementManager.css';

const AnnouncementManager = () => {
  const [activeTab, setActiveTab] = useState('add');

  return (
    <div className="announcement-manager">
      <div className="tab-navigation">
        <button 
          className={`tab-button ${activeTab === 'add' ? 'active' : ''}`}
          onClick={() => setActiveTab('add')}
        >
          ➕ Add Announcement
        </button>
        <button 
          className={`tab-button ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          📋 View Announcements
        </button>
      </div>
      
      <div className="tab-content">
        {activeTab === 'add' ? <AddAnnouncement /> : <AnnouncementsList />}
      </div>
    </div>
  );
};

export default AnnouncementManager;
```

### 7. **client/src/pages/AnnouncementManager.css**
```css
.announcement-manager {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.tab-navigation {
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: center;
  padding: 0;
  margin: 0;
  border-bottom: 1px solid #e9ecef;
  position: sticky;
  top: 0;
  z-index: 100;
}

.tab-button {
  background: transparent;
  border: none;
  padding: 20px 40px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #6c757d;
  border-bottom: 3px solid transparent;
  display: flex;
  align-items: center;
  gap: 8px;
}

.tab-button:hover {
  background-color: #f8f9fa;
  color: #495057;
}

.tab-button.active {
  color: #667eea;
  border-bottom-color: #667eea;
  background-color: #f8f9ff;
}

.tab-content {
  padding: 0;
}

@media (max-width: 768px) {
  .tab-navigation {
    flex-direction: column;
    position: static;
  }
  
  .tab-button {
    padding: 15px 20px;
    text-align: center;
    border-bottom: 1px solid #e9ecef;
    border-right: none;
  }
}
```

### 8. **client/src/pages/AddAnnouncement.js**
```javascript
import React, { useState } from 'react';
import './AddAnnouncement.css';

const AddAnnouncement = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    author: '',
    category: 'COMPETITIONS',
    priority: 'MEDIUM',
    image: null,
    important: false
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const categories = [
    'COMPETITIONS',
    'EVENTS',
    'WORKSHOPS',
    'MEETINGS',
    'ANNOUNCEMENTS',
    'NEWS'
  ];

  const priorities = ['HIGH', 'MEDIUM', 'LOW'];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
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
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          image: 'Image size should be less than 5MB'
        }));
        return;
      }
      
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
      
      if (formData.image) {
        submitData.append('image', formData.image);
      }

      const response = await fetch('/api/announcements', {
        method: 'POST',
        body: submitData,
      });

      const result = await response.json();

      if (response.ok) {
        setMessage('Announcement created successfully!');
        setFormData({
          title: '',
          description: '',
          author: '',
          category: 'COMPETITIONS',
          priority: 'MEDIUM',
          image: null,
          important: false
        });
        document.getElementById('image-input').value = '';
      } else {
        setMessage(`Error: ${result.message || 'Failed to create announcement'}`);
      }
    } catch (error) {
      console.error('Error creating announcement:', error);
      setMessage('Error: Network error. Please check if the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      title: '',
      description: '',
      author: '',
      category: 'COMPETITIONS',
      priority: 'MEDIUM',
      image: null,
      important: false
    });
    setErrors({});
    setMessage('');
    document.getElementById('image-input').value = '';
  };

  return (
    <div className="add-announcement-container">
      <div className="add-announcement-header">
        <h1>Create New Announcement</h1>
        <p>Add a new announcement for the TechStrike Club</p>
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
            {loading ? 'Creating...' : 'Create Announcement'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddAnnouncement;
```

### 9. **client/src/pages/AddAnnouncement.css**
```css
.add-announcement-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f8f9fa;
  min-height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.add-announcement-header {
  text-align: center;
  margin-bottom: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px 20px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.add-announcement-header h1 {
  margin: 0 0 10px 0;
  font-size: 2.5rem;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.add-announcement-header p {
  margin: 0;
  font-size: 1.1rem;
  opacity: 0.9;
}

.add-announcement-form {
  background: white;
  padding: 40px;
  border-radius: 15px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  border: 1px solid #e9ecef;
}

.form-group {
  margin-bottom: 25px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 25px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #495057;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 16px;
  transition: all 0.3s ease;
  background-color: #fff;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  transform: translateY(-1px);
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
  font-family: inherit;
}

.form-group input[type="file"] {
  padding: 8px 12px;
  border: 2px dashed #667eea;
  background-color: #f8f9ff;
  cursor: pointer;
}

.checkbox-group {
  margin: 30px 0;
}

.checkbox-label {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  color: #495057;
  user-select: none;
}

.checkbox-label input[type="checkbox"] {
  width: auto;
  margin-right: 12px;
  transform: scale(1.2);
  accent-color: #667eea;
}

.form-group input.error,
.form-group textarea.error {
  border-color: #dc3545;
  box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1);
}

.error-message {
  display: block;
  color: #dc3545;
  font-size: 13px;
  margin-top: 6px;
  font-weight: 500;
}

.message {
  padding: 15px 20px;
  border-radius: 8px;
  margin: 20px 0;
  font-weight: 500;
  text-align: center;
  animation: slideIn 0.3s ease-out;
}

.message.success {
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.message.error {
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.form-actions {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-top: 40px;
  padding-top: 30px;
  border-top: 1px solid #e9ecef;
}

.btn {
  padding: 14px 30px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  min-width: 150px;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

.btn-secondary {
  background: linear-gradient(135deg, #6c757d 0%, #495057 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(108, 117, 125, 0.3);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .form-actions {
    flex-direction: column;
    align-items: center;
  }
}
```

### 10. **client/src/pages/AnnouncementsList.js**
```javascript
import React, { useState, useEffect } from 'react';
import './AnnouncementsList.css';

const AnnouncementsList = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await fetch('/api/announcements');
      const data = await response.json();
      
      if (data.success) {
        setAnnouncements(data.data);
      } else {
        setError('Failed to fetch announcements');
      }
    } catch (error) {
      console.error('Error fetching announcements:', error);
      setError('Network error. Please check if the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const deleteAnnouncement = async (id) => {
    if (window.confirm('Are you sure you want to delete this announcement?')) {
      try {
        const response = await fetch(`/api/announcements/${id}`, {
          method: 'DELETE',
        });
        
        const data = await response.json();
        
        if (data.success) {
          setAnnouncements(announcements.filter(ann => ann._id !== id));
        } else {
          alert('Failed to delete announcement');
        }
      } catch (error) {
        console.error('Error deleting announcement:', error);
        alert('Error deleting announcement');
      }
    }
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

  if (loading) {
    return <div className="loading">Loading announcements...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="announcements-list-container">
      <div className="announcements-header">
        <h1>TechStrike Club Announcements</h1>
        <p>Total Announcements: {announcements.length}</p>
      </div>

      {announcements.length === 0 ? (
        <div className="no-announcements">
          <h3>No announcements found</h3>
          <p>Create your first announcement to get started!</p>
        </div>
      ) : (
        <div className="announcements-grid">
          {announcements.map((announcement) => (
            <div key={announcement._id} className="announcement-card">
              {announcement.important && (
                <div className="important-badge">★ Important</div>
              )}
              
              {announcement.image && (
                <div className="announcement-image">
                  <img 
                    src={`${announcement.image}`} 
                    alt={announcement.title}
                  />
                </div>
              )}
              
              <div className="announcement-content">
                <div className="announcement-meta">
                  <span 
                    className="category-badge"
                    style={{ backgroundColor: getCategoryColor(announcement.category) }}
                  >
                    {announcement.category}
                  </span>
                  <span 
                    className="priority-badge"
                    style={{ backgroundColor: getPriorityColor(announcement.priority) }}
                  >
                    {announcement.priority}
                  </span>
                </div>
                
                <h3 className="announcement-title">{announcement.title}</h3>
                <p className="announcement-description">{announcement.description}</p>
                
                <div className="announcement-footer">
                  <div className="author-info">
                    <strong>By: {announcement.author}</strong>
                    <span className="created-date">
                      {new Date(announcement.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="announcement-actions">
                    <button 
                      className="delete-btn"
                      onClick={() => deleteAnnouncement(announcement._id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AnnouncementsList;
```

### 11. **client/src/pages/AnnouncementsList.css**
```css
.announcements-list-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f8f9fa;
  min-height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.announcements-header {
  text-align: center;
  margin-bottom: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px 20px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.announcements-header h1 {
  margin: 0 0 10px 0;
  font-size: 2.5rem;
  font-weight: 700;
}

.loading, .error {
  text-align: center;
  padding: 40px;
  font-size: 1.2rem;
  color: #6c757d;
}

.error {
  color: #dc3545;
  background-color: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 8px;
  margin: 20px 0;
}

.announcements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 25px;
  margin-top: 30px;
}

.announcement-card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
  position: relative;
  border: 1px solid #e9ecef;
}

.announcement-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
}

.important-badge {
  position: absolute;
  top: 15px;
  right: 15px;
  background: linear-gradient(135deg, #ff6b6b, #feca57);
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  z-index: 2;
}

.announcement-image {
  height: 200px;
  overflow: hidden;
}

.announcement-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.announcement-content {
  padding: 25px;
}

.announcement-meta {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.category-badge, .priority-badge {
  padding: 4px 10px;
  border-radius: 15px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: white;
}

.announcement-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 15px 0;
  line-height: 1.3;
}

.announcement-description {
  color: #6c757d;
  line-height: 1.6;
  margin: 0 0 20px 0;
}

.announcement-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-top: 15px;
  border-top: 1px solid #e9ecef;
}

.author-info {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.delete-btn {
  background: linear-gradient(135deg, #ff6b6b, #ee5a52);
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

@media (max-width: 768px) {
  .announcements-grid {
    grid-template-columns: 1fr;
  }
}
```

---

## 🔧 Backend Code

### 12. **server/package.json**
```json
{
  "name": "techstrike-server",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "TechStrike Club",
  "license": "ISC",
  "description": "TechStrike Club Backend API",
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^17.0.1",
    "express": "^5.1.0",
    "mongoose": "^8.16.1",
    "multer": "^1.4.5-lts.1"
  },
  "devDependencies": {
    "nodemon": "^3.1.10"
  }
}
```

### 13. **server/index.js**
```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Serve static files from uploads directory
app.use('/uploads', express.static(uploadsDir));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/techstrike';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Announcement Schema
const announcementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    minlength: 3
  },
  description: {
    type: String,
    required: true,
    trim: true,
    minlength: 10
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    enum: ['COMPETITIONS', 'EVENTS', 'WORKSHOPS', 'MEETINGS', 'ANNOUNCEMENTS', 'NEWS'],
    default: 'COMPETITIONS'
  },
  priority: {
    type: String,
    enum: ['HIGH', 'MEDIUM', 'LOW'],
    default: 'MEDIUM'
  },
  image: {
    type: String,
    default: null
  },
  important: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
announcementSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Announcement = mongoose.model('Announcement', announcementSchema);

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// Routes

// Get all announcements
app.get('/api/announcements', async (req, res) => {
  try {
    const announcements = await Announcement.find()
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: announcements
    });
  } catch (error) {
    console.error('Error fetching announcements:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching announcements',
      error: error.message
    });
  }
});

// Get a single announcement by ID
app.get('/api/announcements/:id', async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    
    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Announcement not found'
      });
    }
    
    res.json({
      success: true,
      data: announcement
    });
  } catch (error) {
    console.error('Error fetching announcement:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching announcement',
      error: error.message
    });
  }
});

// Create a new announcement
app.post('/api/announcements', upload.single('image'), async (req, res) => {
  try {
    const { title, description, author, category, priority, important } = req.body;
    
    // Validation
    if (!title || !description || !author) {
      return res.status(400).json({
        success: false,
        message: 'Title, description, and author are required'
      });
    }
    
    if (title.length < 3) {
      return res.status(400).json({
        success: false,
        message: 'Title must be at least 3 characters long'
      });
    }
    
    if (description.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Description must be at least 10 characters long'
      });
    }
    
    const announcementData = {
      title,
      description,
      author,
      category: category || 'COMPETITIONS',
      priority: priority || 'MEDIUM',
      important: important === 'true' || important === true
    };
    
    // Add image path if file was uploaded
    if (req.file) {
      announcementData.image = `/uploads/${req.file.filename}`;
    }
    
    const announcement = new Announcement(announcementData);
    const savedAnnouncement = await announcement.save();
    
    res.status(201).json({
      success: true,
      message: 'Announcement created successfully',
      data: savedAnnouncement
    });
  } catch (error) {
    console.error('Error creating announcement:', error);
    
    // Delete uploaded file if there was an error
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Error deleting file:', err);
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error creating announcement',
      error: error.message
    });
  }
});

// Update an announcement
app.put('/api/announcements/:id', upload.single('image'), async (req, res) => {
  try {
    const { title, description, author, category, priority, important } = req.body;
    const announcementId = req.params.id;
    
    const announcement = await Announcement.findById(announcementId);
    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Announcement not found'
      });
    }
    
    // Update fields
    if (title) announcement.title = title;
    if (description) announcement.description = description;
    if (author) announcement.author = author;
    if (category) announcement.category = category;
    if (priority) announcement.priority = priority;
    if (important !== undefined) {
      announcement.important = important === 'true' || important === true;
    }
    
    // Handle image update
    if (req.file) {
      // Delete old image if it exists
      if (announcement.image) {
        const oldImagePath = path.join(__dirname, announcement.image);
        fs.unlink(oldImagePath, (err) => {
          if (err) console.error('Error deleting old image:', err);
        });
      }
      announcement.image = `/uploads/${req.file.filename}`;
    }
    
    const updatedAnnouncement = await announcement.save();
    
    res.json({
      success: true,
      message: 'Announcement updated successfully',
      data: updatedAnnouncement
    });
  } catch (error) {
    console.error('Error updating announcement:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating announcement',
      error: error.message
    });
  }
});

// Delete an announcement
app.delete('/api/announcements/:id', async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    
    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Announcement not found'
      });
    }
    
    // Delete associated image file
    if (announcement.image) {
      const imagePath = path.join(__dirname, announcement.image);
      fs.unlink(imagePath, (err) => {
        if (err) console.error('Error deleting image file:', err);
      });
    }
    
    await Announcement.findByIdAndDelete(req.params.id);
    
    res.json({
      success: true,
      message: 'Announcement deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting announcement:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting announcement',
      error: error.message
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File size too large. Maximum size is 5MB.'
      });
    }
  }
  
  res.status(500).json({
    success: false,
    message: error.message || 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`MongoDB connected to: ${MONGODB_URI}`);
});
```

### 14. **server/.env**
```env
# Server Configuration
PORT=5000

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/techstrike

# Environment
NODE_ENV=development
```

---

## 🚀 Running the Application

### Quick Start (One Command)
```bash
# Install all dependencies and start both client and server
npm install && npm run install-all && npm run dev
```

### Manual Start
```bash
# Terminal 1 - Start Server
cd server
npm install
npm run dev

# Terminal 2 - Start Client
cd client
npm install
npm start
```

### URLs
- **Client**: http://localhost:3000
- **Server**: http://localhost:5000
- **API**: http://localhost:5000/api/announcements

---

## 📊 Database

The application automatically creates a MongoDB database named **"techstrike"** with an **"announcements"** collection.

### Sample Data Structure
```javascript
{
  "_id": "...",
  "title": "TechStrike Game Fest",
  "description": "Are you ready to put your gaming skills to the test?...",
  "author": "Organizing Committee",
  "category": "COMPETITIONS",
  "priority": "HIGH",
  "image": "/uploads/image-1234567890.jpg",
  "important": true,
  "createdAt": "2025-07-29T12:19:00.000Z",
  "updatedAt": "2025-07-29T12:19:00.000Z"
}
```

---

## ✨ Features Summary

✅ **Complete CRUD Operations**  
✅ **Image Upload Support**  
✅ **Form Validation**  
✅ **Responsive Design**  
✅ **Professional UI/UX**  
✅ **MongoDB Integration**  
✅ **Error Handling**  
✅ **Single Package.json Management**

Your TechStrike Club announcement system is now ready! 🎉

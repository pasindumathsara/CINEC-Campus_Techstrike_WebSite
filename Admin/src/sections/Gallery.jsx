import React from 'react';
import './Gallery.css';

const Gallery = () => {
    // In a real scenario, these could be fetched from an API or a static list of the project's images.
    // For now, we utilize placeholders and common asset paths.
    const images = [
        { id: 1, name: 'Main Logo', path: '/Assets/Logo/logo.svg', url: 'https://images.unsplash.com/photo-1747134392471-831ea9a48e1e?q=80&w=400' },
        { id: 2, name: 'Hero Banner', path: '/Assets/Hero/banner.jpg', url: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=400' },
        { id: 3, name: 'Team Member 1', path: '/Assets/Team/member1.jpg', url: 'https://i.pravatar.cc/300?img=1' },
        { id: 4, name: 'Team Member 2', path: '/Assets/Team/member2.jpg', url: 'https://i.pravatar.cc/300?img=2' },
        { id: 5, name: 'Event Spotlight', path: '/Assets/Events/event1.jpg', url: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=400' },
        { id: 6, name: 'Sub-Pillar Icon', path: '/Assets/Content/pillar1.svg', url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400' },
        { id: 7, name: 'About Us Image', path: '/Assets/Hero/about.jpg', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=400' },
        { id: 8, name: 'Contact Background', path: '/Assets/UI/contact-bg.jpg', url: 'https://images.unsplash.com/photo-1557426272-fc759fbb7a8d?q=80&w=400' },
    ];

    return (
        <div className="gallery-container">
            <div className="gallery-header">
                <h2 className="text-2xl font-bold text-gray-800">Website Asset Gallery</h2>
                <p className="text-gray-500 text-sm mt-1">View and manage all visual assets used across the platform</p>
            </div>

            <div className="gallery-grid">
                {images.map((image) => (
                    <div key={image.id} className="gallery-item">
                        <div className="gallery-image-wrapper">
                            <img src={image.url} alt={image.name} className="gallery-image" />
                            <div className="gallery-overlay">
                                <button className="view-btn">View Full Size</button>
                            </div>
                        </div>
                        <div className="gallery-info">
                            <h3 className="image-name">{image.name}</h3>
                            <p className="image-path">{image.path}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery;

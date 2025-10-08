import React, { useState } from 'react';
import './ProfileCard.css';

function ProfileCard({ profile }) {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [viewCount, setViewCount] = useState(0);
    const [favoriteHobbies, setFavoriteHobbies] = useState([]);
    const [showContactForm, setShowContactForm] = useState(false);
    const [contactData, setContactData] = useState({ name: '', email: '', message: '' });

    const toggleTheme = () => setIsDarkMode(prev => !prev);
    const cardClassName = `profile-card ${isDarkMode ? 'dark-mode' : ''}`;
    const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase();

    const handleCardClick = () => setViewCount(prev => prev + 1);

    const toggleFavoriteHobby = (hobby) => {
        setFavoriteHobbies(prev =>
            prev.includes(hobby) ? prev.filter(h => h !== hobby) : [...prev, hobby]
        );
    };

    const handleSkillClick = (skill) => {
        alert(`${profile.name} มีความเชี่ยวชาญใน ${skill}!`);
    };

    const handleContactClick = (e) => {
        e.stopPropagation();
        setShowContactForm(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setContactData(prev => ({ ...prev, [name]: value }));
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        alert(`Message sent to ${profile.name}!\n\n${JSON.stringify(contactData)}`);
        setShowContactForm(false);
    };

    return (
        <div className={cardClassName} onClick={handleCardClick}>
            {/* View Counter */}
            <div className="view-counter">👁️ Views: {viewCount}</div>

            {/* Header */}
            <div className="profile-header">
                <button 
                    className="theme-toggle" 
                    onClick={(e) => { e.stopPropagation(); toggleTheme(); }}
                >
                    {isDarkMode ? '🌙' : '☀️'}
                </button>

                <div className="profile-avatar">{getInitials(profile.name)}</div>

                <div className="profile-name-id">
                    <h1 className="profile-name">{profile.name}</h1>
                    <div className="student-id">{profile.studentId}</div>
                </div>
            </div>

            {/* Profile Info */}
            <div className="profile-info">
                <div className="info-item">
                    <div className="info-label">สาขา</div>
                    <div className="info-value">{profile.major}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">ชั้นปี</div>
                    <div className="info-value">{profile.year}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">อายุ</div>
                    <div className="info-value">{profile.age} ปี</div>
                </div>
                <div className="info-item">
                    <div className="info-label">เกรด</div>
                    <div className="info-value">
                        {profile.gpa.toFixed(2)}
                        {profile.gpa >= 3.5 && ' 🌟'}
                    </div>
                </div>
            </div>

            {/* Achievement Badges */}
            <div className="profile-section">
                <h3>🏆 Achievements</h3>
                <div className="achievements">
                    {profile.gpa >= 3.5 && <span className="achievement-badge">🌟 เกียรตินิยม</span>}
                    {profile.skills.length >= 5 && <span className="achievement-badge">💪 Multi-skilled</span>}
                </div>
            </div>

            {/* Hobbies */}
            <div className="profile-section">
                <h3>🎯 งานอดิเรก</h3>
                <ul className="hobbies-list">
                    {profile.hobbies.map((hobby, i) => (
                        <li
                            key={i}
                            className={`hobby-item ${favoriteHobbies.includes(hobby) ? 'favorite' : ''}`}
                            onClick={(e) => { e.stopPropagation(); toggleFavoriteHobby(hobby); }}
                        >
                            {hobby} {favoriteHobbies.includes(hobby) && '💖'}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Contact Form */}
            {showContactForm && (
                <div className="contact-form">
                    <form onSubmit={handleFormSubmit}>
                        <input 
                            type="text" 
                            name="name" 
                            placeholder="Your Name"
                            value={contactData.name} 
                            onChange={handleInputChange} 
                            required
                        />
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="Your Email"
                            value={contactData.email} 
                            onChange={handleInputChange} 
                            required
                        />
                        <textarea
                            name="message"
                            placeholder="Message"
                            value={contactData.message}
                            onChange={handleInputChange}
                            required
                        />
                        <button type="submit">Send</button>
                        <button type="button" onClick={() => setShowContactForm(false)}>Cancel</button>
                    </form>
                </div>
            )}

            {/* Skills */}
            <div className="profile-section">
                <h3>💻 ทักษะ</h3>
                <div className="skills">
                    {profile.skills.map((skill, i) => (
                        <div
                            key={i}
                            className="skill-tag"
                            onClick={(e) => { e.stopPropagation(); handleSkillClick(skill); }}
                        >
                            {skill}
                        </div>
                    ))}
                </div>
            </div>

            {/* Social Links */}
            {profile.socialLinks && profile.socialLinks.length > 0 && (
                <div className="profile-section">
                    <h3>🌐 Social Media</h3>
                    <div className="social-links">
                        {profile.socialLinks.map((link, i) => (
                            <a
                                key={i}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-link"
                            >
                                {link.platform}
                            </a>
                        ))}
                    </div>
                </div>
            )}

            {/* Contact Button */}
            <button className="contact-button" onClick={handleContactClick}>
                📧 ติดต่อ {profile.name}
            </button>
        </div>
    );
}

export default ProfileCard;

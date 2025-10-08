import React from 'react';
import ProfileCard from './ProfileCard';

function App() {
  // ข้อมูลโปรไฟล์ตัวอย่าง
  const sampleProfile = {
    name: "ไตรภพ ก๋องใจ",
    studentId: "67543210017-9",
    major: "วิศวกรรมซอฟต์แวร์",
    year: 2,
    age: 19,
    gpa: 3.00,
    email: "taiphob_ko67@live.rmutl.ac.th",
    hobbies: [
      "นอนเล่น",
      "เล่นเกม",
      "ดูหนัง",
      "เล่นบาสเกตบอล",
      "กินของอร่อยๆ"
    ],
    skills: [
      "JavaScript",
      "React.js",
      "HTML/CSS",
      "Python",
      "Git",
      "Node.js"
    ],
    socialLinks: [
      { platform: "GitHub", url: "https://github.com/ChaTemtp/" },
      { platform: "Roblox", url: "https://www.roblox.com/users/1256852228/profile" },
      { platform: "Instagram", url: "https://www.instagram.com/cha_tem50/" }
    ]
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(45deg, #f0f2f5 0%, #e8eaf6 100%)',
      padding: '20px'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ 
          color: '#333', 
          fontSize: '32px',
          margin: '20px 0'
        }}>
          🎓 Personal Profile Card
        </h1>
        <p style={{ color: '#666', fontSize: '16px' }}>
          Lab 3.1 - ทำความรู้จักกับ React.js และ JSX
        </p>
      </div>
      
      <ProfileCard profile={sampleProfile} />
    </div>
  );
}

export default App;


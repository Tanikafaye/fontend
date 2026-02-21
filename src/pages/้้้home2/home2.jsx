import React from 'react';
import { Link } from 'react-router-dom'; // 1. เพิ่มบรรทัดนี้
import './home2.css';
import DogImg from '../../assets/dog.png'

// 2. เปลี่ยนชื่อตรงนี้เป็น Home2
const Home2 = () => {
  return (
    <div className="home-container">
      
      <nav className="navbar">
        <div className="logo">
          <span className="icon">🐾</span>
          <span className="brand-name">PET BUDDY</span>
        </div>
        <ul className="menu">
           {/* 3. ใส่ Link ให้กดกลับไปหน้าแรกได้ */}
           <li>
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              หน้าแรก
            </Link>
          </li>
          <li>
            <Link to="/care" style={{ textDecoration: 'none', color: 'inherit' }}>
              วิธีการดูแล
            </Link>
          </li>
        </ul>
      </nav>

      {/* ... ส่วนเนื้อหา Search และ Comments ... */}
      <div className="search-section">
        <div className="search-bar">
          <input type="text" placeholder="คำค้นหา" />
          <span className="search-icon">🔍</span>
        </div>
      </div>

      <div className="content-card">
        <h2 className="section-title">ความคิดเห็น</h2>
        <div className="comments-list">
          <div className="comment-item">
            <div className="user-icon">👥</div>
            <div className="comment-text">
              <strong>นาย A</strong>
              <p>ขอบคุณสำหรับความรู้เกี่ยวกับสัตว์</p>
            </div>
          </div>
          <div className="comment-item">
            <div className="user-icon">👥</div>
            <div className="comment-text">
              <strong>นาย B</strong>
              <p>เพิ่งรู้วิธีดูแลน้องแมวก็วันนี้ครับ</p>
            </div>
          </div>
        </div>
        <div className="card-image">
           <img 
            src={DogImg}
            alt="Dog and Cat" 
          />
        </div>
      </div>

    </div>
  );
};

export default Home2; // 4. export ชื่อ Home2
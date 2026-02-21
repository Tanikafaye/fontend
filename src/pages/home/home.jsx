import React from 'react';
import { Link } from 'react-router-dom'; // 1. เพิ่มบรรทัดนี้
import './home.css';
import DogImg from '../../assets/dog.png'

const Home = () => {
  return (
    <div className="home-container">
      
      <nav className="navbar">
        <div className="logo">
          <span className="icon">🐾</span> 
          <span className="brand-name">PET BUDDY</span>
        </div>
        <ul className="menu">
          {/* 2. เปลี่ยน <li> เป็น <Link> */}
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

      {/* ... ส่วนเนื้อหา Hero ... */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            มือใหม่หัดเลี้ยงสัตว์ <br />
            ไม่ต้องเป็นห่วง <br />
            เราจะดูแลคุณเอง
          </h1>
        </div>
        <div className="hero-image">
          <img 
            src={DogImg} 
            alt="Dog and Cat" 
          />
        </div>
      </section>
    </div>
  );
};

export default Home;
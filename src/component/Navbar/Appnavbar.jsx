import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import styles from './Appnavbar.module.css'; 
import { NavLink } from 'react-router-dom'; 

export default function Appnavbar() {

  return (
    <Navbar expand="lg" variant="dark" className={`${styles.customNav} fixed-top py-2`}>
      <Container className="d-flex justify-content-between align-items-center">
        
        <Navbar.Brand href="#" className="d-flex align-items-center m-0 order-1">
          <div>
            <img className={styles.navLogo} src="/logo-GdqARQRt.png" alt="logo" />
          </div>
          <div className="text-end me-2">
            <h5 className="mb-0 fw-bold text-white">عدسة</h5>
            <p className={`mb-0 fs-6 ${styles.partlogo}`}>عالم التصوير الفوتوغرافي</p>
          </div>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0" />
        
        <Navbar.Collapse id="basic-navbar-nav" className="order-3 order-lg-2">
          <Nav className={`${styles.navPillContainer} mx-auto`}>
            <NavLink to="/" className={({ isActive }) =>  isActive ? `${styles.navLink} ${styles.active} px-3 mx-2` : `${styles.navLink} px-3 mx-2`}>
              الرئيسية
            </NavLink>

            <NavLink to="/blog" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active} px-3  mx-2` : `${styles.navLink} px-3 mx-2`}>
              المدونة
            </NavLink>

            <NavLink to="/about" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active} px-3  mx-2` : `${styles.navLink} px-3 mx-2`}>
              من نحن
            </NavLink>
          </Nav>
        </Navbar.Collapse>

        <div className="d-flex align-items-center order-2 order-lg-3">
            <i className="fa-solid fa-magnifying-glass text-white m-3" style={{cursor: 'pointer'}}></i>
            <Button className={`${styles.btnOrange} rounded-pill py-2 px-4 d-none d-md-block`}>
              <NavLink to="/blog"> ابدأ القراءة</NavLink>
            </Button>
        </div>

      </Container>
    </Navbar>
  );
}
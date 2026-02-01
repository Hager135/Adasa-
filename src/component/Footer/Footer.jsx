import React from 'react'
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { NavLink } from 'react-router-dom'; 
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <>
    <footer className={`${styles.footer}`}>
      <Container>
        <hr className={styles.hr} />
        <Row className="  g-3 text-end">
          <Col lg={3} md={6} xs={12}>
            <div className="d-flex align-items-center justify-content-start mb-3">
              <div className={styles.logoBox}>ع</div>
              <h4 className="text-white mb-0 mx-3">عدسة</h4>
            </div>
            <p className={styles.text}>
              مدونة متخصصة في فن التصوير الفوتوغرافي،<br /> نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
            </p>
            <div className="d-flex justify-content-start gap-3 mt-3">
               <a className={styles.socialIcon} href="https://x.com/adasah"><i className="fa-brands fa-x-twitter"></i></a>
               <a  className={styles.socialIcon} href="https://github.com/adasah"><i className="fa-brands fa-github"></i></a>
               <a  className={styles.socialIcon} href="https://www.linkedin.com/company/unavailable/"><i className="fa-brands fa-linkedin"></i></a>
               <a  className={styles.socialIcon} href="https://www.youtube.com/@adasah"><i className="fa-brands fa-youtube"></i></a>
            </div>
          </Col>

          <Col lg={3} md={6} xs={12}>
            <h5 className={styles.title}>استكشف</h5>
            <ul className="list-unstyled">
              <li><NavLink to="/" className={styles.link}>الرئيسية</NavLink></li>
              <li><NavLink to="/blog" className={styles.link}>المدونة</NavLink></li>
              <li><NavLink to="/about" className={styles.link}>من نحن</NavLink></li>
            </ul>
          </Col>

          <Col lg={3} md={6} xs={12}>
            <h5 className={styles.title}>التصنيفات</h5>
            <ul className="list-unstyled">
              <li><a href="#" className={styles.link}>إضاءة</a></li>
              <li><a href="#" className={styles.link}>بورتريه</a></li>
              <li><a href="#" className={styles.link}>مناظر طبيعية</a></li>
              <li><a href="#" className={styles.link}>تقنيات</a></li>
            </ul>
          </Col>

          <Col lg={3} md={6} xs={12}>
            <h5 className={styles.title}>ابقى على اطلاع</h5>
            <p className={styles.text}>اشترك للحصول على أحدث المقالات <br />والتحديثات.</p>
            <Form className="mt-3">
              <Form.Control type="email" placeholder="أدخل بريدك الإلكتروني" className={styles.input }/>
              <Button className={styles.btnOrange + " w-100 mt-2 rounded-5"}>اشترك</Button>
            </Form>
          </Col>
        </Row>
        <hr className={styles.hr} />

<div className="d-flex flex-column flex-md-row justify-content-between align-items-center py-3">
    <p className={`${styles.copyright} mb-0 order-2 order-md-1`}>
        © 2026 عدسة. صنع بكل <i className={`fa-solid fa-heart mx-1 ${styles.heartIcon}`}></i> جميع الحقوق محفوظة
    </p>

    <div className={`${styles.footerLinks} mb-3 mb-md-0 order-1 order-md-2`}>
        <a href="#">شروط الخدمة</a>
        <a href="#" className="mx-3">سياسة الخصوصية</a>
    </div>
</div>
      </Container>
    </footer>
    </>
  )
}

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Button, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import styles from './Home.module.css';

export default function Home() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    axios.get('/data.json')
      .then(res => {
        const fetchedPosts = res.data[0]?.posts || [];
        setArticles(fetchedPosts);
      })
      .catch(err => console.log("خطأ في جلب البيانات:", err));
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className={`${styles.heroWrapper} d-flex align-items-center py-5`}>
        <Container className="text-center mt-5">
          <div className={`${styles.badgeWrapper} mb-4`}>
            <span className={styles.badgeDots}>••</span>
            <span className={styles.badgeText}>مرحباً بك في عدسة</span>
          </div>
          <h1 className={`${styles.mainTitle} mb-3`}>
            اكتشف <span className={styles.orangeText}>فن</span> <br />
            التصوير الفوتوغرافي
          </h1>
          <p className={`${styles.subTitle} mx-auto fs-4 mb-5`}>
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>
          <div className="d-flex justify-content-center gap-3 mb-5">
            <Link to="/blog">
              <Button className={`${styles.primaryBtn} rounded-pill px-4 py-2`}>
              استكشف المقالات <i className="fa-solid fa-arrow-left me-2"></i>
              </Button>
            </Link>
            <Button className={`${styles.secondaryBtn} rounded-pill px-4 py-2 text-white`}>
              <i className="fa-regular fa-circle-question ms-2"></i> اعرف المزيد
            </Button>
          </div>

          <Row className="justify-content-center g-4 mt-5">
            {[
              { icon: "fa-newspaper", num: "+50", text: "مقالة" },
              { icon: "fa-users", num: "+10 ألف", text: "قارئ" },
              { icon: "fa-folder", num: "4", text: "تصنيفات" },
              { icon: "fa-pen-nib", num: "6", text: "كاتب" }
            ].map((stat, idx) => (
              <Col key={idx} xs={12} sm={6} md={3}>
                <div className={styles.statCard}>
                  <i className={`fa-solid ${stat.icon} mb-2`}></i>
                  <h3>{stat.num}</h3>
                  <span>{stat.text}</span>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Articles Section */}
      <section className={`${styles.articlesSection} py-5`}>
        <Container>
          <div className="d-flex justify-content-between align-items-end mb-5">
            <div className="text-end">
              <div className={styles.badgeWrapper}>
                <span className={styles.badgeDots}>••</span>
                <span className={styles.badgeText}>مميز</span>
              </div>
              <h2 className={styles.mainTitle}>مقالات مختارة</h2>
              <p className={styles.subTitle}>محتوى منتقى لبدء رحلة تعلمك</p>
            </div>
            <Link to="/blog">
              <Button className={`${styles.primaryBtn} rounded-pill text-white px-4`}>
              عرض الكل <i className="fa-solid fa-arrow-left me-2"></i>
              </Button>
            </Link>
          </div>

          <Row className="g-4">
  {articles?.slice(0, 3).map((article) => (
    <Col key={article.id} xs={12}>
      <Link to={`/blog/${article.id}`} className="text-decoration-none">
        <div className={styles.cardWrapper}>
          <Row className="g-0 align-items-stretch">
            <Col md={6} className="position-relative">
              <span className={styles.featuredBadge}>
                <i className="fa-solid fa-star ms-1"></i> مميز
              </span>
              <img src={article.image} alt={article.title} className={styles.articleImg} />
            </Col>

            <Col md={6} className="p-4 p-lg-5 text-end d-flex flex-column justify-content-center">
              <div className="d-flex justify-content-start gap-3 mb-3">
                <span className={styles.categoryBadge}>{article.category}</span>
                <span className="text-secondary small">
                  <i className="far fa-clock ms-1"></i> {article.readTime}
                </span>
              </div>
              
              <h3 className="text-white fw-bold mb-3 fs-2">{article.title}</h3>
              <p className="text-secondary mb-4">{article.excerpt}</p>
              
              <div className="d-flex align-items-center justify-content-between mt-auto pt-5">
                <div className="d-flex align-items-center gap-2">
                  <div className="position-relative">
                    <img src={article.author?.avatar} alt="" className={styles.authorImg} />
                    <span className={styles.statusDot}></span>
                  </div>
                  <div className="text-end">
                    <h6 className="text-white mb-0 small">{article.author?.name}</h6>
                    <h6 className='mt-2' style={{fontSize: '12px' , color:'#737373'}}>{article.date}</h6>
                  </div>
                </div>
                
                <div className={styles.readMoreLink}>
                  اقرأ المقال <i className="fa-solid fa-arrow-left me-2"></i>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </Link>
    </Col>
  ))}
          </Row>
        </Container>
      </section>

      {/* category section */}
      <section className={`${styles.categoriesSection} py-5`}>
        <Container>
          <div className="text-center mb-5">
            <div className={`${styles.badgeWrapper} d-inline-flex mx-auto mb-3`}>
              <span className={styles.badgeDots}>••</span>
              <span className={styles.badgeText}>التصنيفات</span>
            </div>
            <h2 className={`${styles.mainTitle}`}>استكشف حسب الموضوع</h2>
            <p className={`${styles.subTitle} text-secondary `}>اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>

          <Row className="g-4 justify-content-start">
  {[
    { name: "إضاءة", count: 3, icon: "fa-gear", color: "#f26522" },
    { name: "بورتريه", count: 3, icon: "fa-user", color: "#f26522" },
    { name: "مناظر طبيعية", count: 2, icon: "fa-mountain-sun", color: "#f26522" },
    { name: "تقنيات", count: 5, icon: "fa-sliders", color: "#f26522" },
    { name: "معدات", count: 3, icon: "fa-gear", color: "#f26522" }
  ].map((cat, idx) => (
    <Col key={idx} xs={12} sm={6} md={4} lg={3}>
      <Link to={`/blog?category=${cat.name}`} className="text-decoration-none">
        <div className={styles.categoryCard}>
          <div className={styles.hoverArrowBox}>
            <i className="fa-solid fa-angle-left"></i>
          </div>

          <div className={styles.iconBox}>
            <i className={`fa-solid ${cat.icon}`}></i>
          </div>
          <h4 className="text-white fw-bold mb-2">{cat.name}</h4>
          <span className="text-secondary small">{cat.count} مقالة</span>
        </div>
      </Link>
    </Col>
  ))}
          </Row>
        </Container>
      </section>

      {/* the latest art section */}
      <section className={`${styles.latestSection} py-5`}>
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-5">
            <div className="text-end">
              <div className={`${styles.badgeWrapper} mb-4`}>
                <span className={styles.badgeDots}>••</span>
                <span className={styles.badgeText}>الاحدث</span>
              </div>
              <h2 className={styles.mainTitle}>احدث المقالات</h2>
              <p className={styles.subTitle}>محتوى جديد طازج من المطبعة</p>
            </div>
            <Link to="/blog" className={styles.readMoreLink}>
              عرض جميع المقالات <i className="fa-solid fa-arrow-left ms-2"></i>
            </Link>
          </div>

          <Row className="g-4">
  {articles.slice(3, 6).map((post) => (
    <Col key={post.id} lg={4} md={6}>
      <Link to={`/blog/${post.id}`} className="text-decoration-none">
        <div className={styles.postCard}>
          <div className={styles.imageWrapper}>
            <span className={styles.cardCategoryBadge}>{post.category}</span>
            <img src={post.image} alt={post.title} className={styles.cardImg} />
          </div>

          <div className={styles.cardBody}>
            <div className="d-flex gap-3 mb-3 justify-content-start text-secondary small">
              <span> <i className="far fa-clock ms-1"></i>{post.readTime}</span>
              <span>{post.date}</span>
            </div>
            
            <h4 className={styles.cardTitle}>{post.title}</h4>
            <p className={styles.cardExcerpt}>{post.excerpt}</p>
            <hr className={styles.customHr} />

            <div className="d-flex align-items-center justify-content-between mt-4">
              <div className="d-flex align-items-center gap-2">
                <img src={post.author.avatar} alt={post.author.name} className={styles.miniAvatar} />
                <div className="text-end">
                  <h6 className="text-white mb-2 small">{post.author.name}</h6>
                  <h6 style={{fontSize: '12px', color:"#5E5E5E"}}>{post.author.role}</h6>
                </div>
              </div>
              
              <div className={styles.arrowCircle}>
                <i className="fa-solid fa-angle-left"></i>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </Col>
  ))}
          </Row>
        </Container>
      </section>
      
      {/* newsletterSection */}
      <section className="py-5" style={{ backgroundColor: '#000' }}>
        <Container>
          <div className="rounded-5 p-5 text-center" style={{ backgroundColor: '#151515', maxWidth: '900px', margin: '0 auto' }}>
      
            <div className={`${styles.orangeBox} d-flex align-items-center justify-content-center mx-auto mb-4`}>
              <i className="fa-solid fa-envelope fs-4 text-white"></i>
            </div>
            <h2 className="text-white fw-bold mb-3" >اشترك في <span style={{color: '#FF6B00'}}>نشرتنا الإخبارية</span></h2>
            <p className="text-secondary mb-5">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>

            <div className="row g-3 justify-content-center mb-4 mx-auto" style={{ maxWidth: '600px' }}>
              <div className="col-sm-8 ">
                <input type="email" className= {`form-control ${styles.emailInput} bg-black border-secondary text-white text-end rounded-3 py-3`} placeholder="أدخل بريدك الإلكتروني"style={{ borderColor: '#252525' }}/>
              </div>
              <div className="col-sm-4 ">
                  <button className="btn w-100 fw-bold rounded-3 py-3" style={{ backgroundColor: '#FF6B00', color: '#fff' }}>
                        <a href="https://adasa-psi.vercel.app/">شترك الآن</a>
                  </button>
              </div>
            </div>

            <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 text-secondary small opacity-50">
              <div className="d-flex align-items-center gap-2">
                <div className={styles.miniAvatars}>
                {articles.slice(0, 3).map((post) => (
                  <img key={post.id}
                      src={post.author.avatar} 
                      className="rounded-circle border border-dark" 
                      width="25" 
                      height="25"
                    alt={post.author.name}/>))}
                </div>
                <span>انضم لـ +10,000 مصور</span>
              </div>
              <span className="d-none d-sm-inline">|</span>
              <span>بدون إزعاج</span>
              <span className="d-none d-sm-inline">|</span>
              <span>إلغاء الاشتراك في أي وقت</span>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
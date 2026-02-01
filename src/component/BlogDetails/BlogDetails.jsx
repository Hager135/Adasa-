import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Container, Row, Col } from 'react-bootstrap';
import styles from './BlogDetails.module.css';

export default function BlogDetails() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [sections, setSections] = useState([]); 
  const [intro, setIntro] = useState(""); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios.get('/data.json')
      .then(res => {
        const posts = res.data[0]?.posts || [];
        const currentArticle = posts.find(post => String(post.id) === String(id));
        
        if (currentArticle) {
          setArticle(currentArticle);
          if (currentArticle.content) {
            const parts = currentArticle.content.split(/##\s+/);
            setIntro(parts[0]); 
            const parsedSections = parts.slice(1).map((part, index) => {
              const newlineIndex = part.indexOf('\n');
              const title = newlineIndex !== -1 ? part.substring(0, newlineIndex).trim() : part.trim(); 
              const content = newlineIndex !== -1 ? part.substring(newlineIndex).trim() : "";
              return { id: `section-${index}`, title, content };
            });
            setSections(parsedSections);
          }

          const suggested = posts
            .filter(p => Number(p.id) > 6 && String(p.id) !== String(id))
            .slice(0, 3);
          setRelatedPosts(suggested);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error:", err);
        setLoading(false);
      });
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return (
    <div className="text-white text-center py-5" style={{backgroundColor: '#0a0a0a', minHeight: '100vh'}}>
      <div className="spinner-border text-primary" role="status"></div>
      <p className="mt-3">جاري التحميل...</p>
    </div>
  );

  if (!article) return (
    <div className="text-white text-center py-5" style={{backgroundColor: '#0a0a0a', minHeight: '100vh'}}>
      <h2 className="mb-4">عذراً، المقال غير موجود.</h2>
      <Link to="/blog" className="btn btn-outline-light rounded-pill px-4">العودة للمدونة</Link>
    </div>
  );

  return (
    <div className={styles.blogDetailsWrapper}>
      {/* 1. Hero Section */}
      <section className={styles.heroSection}>
        <img src={article.image} alt={article.title} className={styles.heroImage} />
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroOverlaySide}></div>

        <nav className={styles.breadcrumbCustom}>
          <Link to="/"><i className="fa-solid fa-house"></i></Link>
          <span className={styles.separator}><i className="fa-solid fa-chevron-left"></i></span>
          <Link to="/blog">المدونة</Link>
          <span className={styles.separator}><i className="fa-solid fa-chevron-left"></i></span>
          <span className={styles.current}>{article.category}</span>
        </nav>

        <div className={styles.heroContent}>
          <Container>
            <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
              <Link to={`/blog?category=${article.category}`} className={styles.categoryBadge}>{article.category}</Link>
              <div className={`${styles.infoInfo} d-flex align-items-center`}>
                <span><i className="fa-regular fa-calendar ms-1"></i>{article.date}</span>
                <span><i className="fa-regular fa-clock ms-1"></i>{article.readTime}</span>
              </div>
            </div>
            <h1 className={styles.heroTitle}>{article.title}</h1>
            <div className={`${styles.authorBoxHero} d-flex align-items-center`}>
              <img src={article.author?.avatar} alt={article.author?.name} />
              <div className="text-end">
                <p className="mb-0 text-white fw-bold">{article.author?.name}</p>
                <p className="mb-0 small text-white-50">{article.author?.role}</p>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* 2. Main Article Content Section */}
      <section className={styles.contentSection}>
        <Container>
          <Row>
            <Col lg={8} className="order-2 order-lg-1">
              <div className={styles.excerptBox}>
                <p>"{article.excerpt}"</p>
              </div>

              <div className={styles.articleContent}>
                <p style={{whiteSpace: 'pre-line'}}>{intro}</p>
                {sections.map((sec) => (
                  <div key={sec.id} id={sec.id}>
                    <h2 className="d-flex align-items-center mt-5 mb-3 text-white fw-bold">
                      <span className={`${styles.sectionIcon} d-flex align-items-center justify-content-center ms-3`}>
                        <i className="fa-solid fa-camera"></i>
                      </span>
                      {sec.title}
                    </h2>
                    <p style={{whiteSpace: 'pre-line'}}>{sec.content}</p>
                  </div>
                ))}
              </div>

              {/* Tags & Share */}
              <div className={styles.sidebarCard + " mt-5"}>
                <div className={`${styles.sidebarHeader} d-flex align-items-center`}>
                   <div className={`${styles.icon} d-flex align-items-center justify-content-center`}><i className="fa-solid fa-tags"></i></div>
                   <h3>الوسوم</h3>
                </div>
                <div className="d-flex flex-wrap gap-2">
                   {article.tags?.map((tag, index) => (
                      <span key={index} className={styles.tag}>#{tag}</span>
                   ))}
                </div>
              </div>

              <div className={styles.sidebarCard}>
                 <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                    <div className={`${styles.sidebarHeader} d-flex align-items-center mb-0`}>
                        <div className={`${styles.icon} d-flex align-items-center justify-content-center`}><i className="fa-solid fa-share-nodes"></i></div>
                        <h3 className="m-0 me-2">شارك المقال</h3>
                    </div>
                    <div className="d-flex gap-2">
                        <button className={`${styles.shareBtn} ${styles.twitter}`}><i className="fa-brands fa-x-twitter"></i></button>
                        <button className={`${styles.shareBtn} ${styles.linkedin}`}><i className="fa-brands fa-linkedin-in"></i></button>
                        <button className={`${styles.shareBtn} ${styles.whatsapp}`}><i className="fa-brands fa-whatsapp"></i></button>
                        <button className={`${styles.shareBtn} ${styles.copy}`}><i className="fa-solid fa-link"></i></button>
                    </div>
                 </div>
              </div>

              <div className={styles.authorBoxFull}>
                <div className="d-flex flex-column flex-sm-row align-items-center align-items-sm-start gap-4">
                  <img src={article.author?.avatar} alt={article.author?.name} />
                  <div className="text-center text-sm-end flex-grow-1">
                    <span className="text-primary small fw-bold text-uppercase" style={{color: '#f97316'}}>كاتب المقال</span>
                    <h4 className="mt-2 text-white">{article.author?.name}</h4>
                    <p className="text-secondary small mb-0">مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.</p>
                  </div>
                </div>
              </div>
            </Col>

            {/* Sidebar */}
            <Col lg={4} className="order-1 order-lg-2 mb-4 mb-lg-0">
               <div className={`${styles.stickySidebarContainer} d-flex flex-column gap-3`}>
                  {sections.length > 0 && (
                    <div className={styles.sidebarCard}>
                        <div className={`${styles.sidebarHeader} d-flex align-items-center`}>
                            <div className={`${styles.icon} d-flex align-items-center justify-content-center`}><i className="fa-solid fa-list-ul"></i></div>
                            <h3>محتويات المقال</h3>
                        </div>
                        <nav className="d-flex flex-column gap-2">
                            {sections.map((sec, idx) => (
                                <a key={idx} href={`#${sec.id}`} className={`${styles.tocItem} d-flex align-items-center w-100 text-decoration-none`}>
                                    <span className={`${styles.tocNumber} d-flex align-items-center justify-content-center`}>{idx + 1}</span>
                                    <span>{sec.title}</span>
                                </a>
                            ))}
                        </nav>
                    </div>
                  )}

                  <div className={styles.sidebarCard}>
                      <Row className="g-2">
                          <Col xs={6}>
                              <div className={`${styles.statBox} d-flex flex-column align-items-center`}>
                                  <i className="fa-solid fa-clock"></i>
                                  <span className={styles.statVal}>{article.readTime}</span>
                                  <span className={styles.statLbl}>وقت القراءة</span>
                              </div>
                          </Col>
                          <Col xs={6}>
                              <div className={`${styles.statBox} d-flex flex-column align-items-center`}>
                                  <i className="fa-solid fa-calendar-days"></i>
                                  <span className={styles.statVal}>{article.date}</span>
                                  <span className={styles.statLbl}>تاريخ النشر</span>
                              </div>
                          </Col>
                      </Row>
                  </div>

                  <div className={styles.subscribeCardAlt}>
                      <div className={styles.subIconBox}><i className="fa-solid fa-envelope"></i></div>
                      <h3 className="fs-5 text-white mb-2 fw-bold">لا تفوّت جديدنا</h3>
                      <button className={styles.subActionBtn}>تصفح المزيد</button>
                  </div>
               </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className={styles.relatedSectionFullWidth}>
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-5 flex-wrap gap-3">
            <div className="text-end d-flex align-items-center gap-3">
             <div className={styles.relatedIconBox}>
                <i className="fa-solid fa-layer-group text-primary"></i>
              </div>
              <div>
                <h2 className="text-white fw-bold mb-1 fs-3">مقالات قد تعجبك</h2>
                <p className="text-secondary small mb-0">استكشف المزيد من المحتوى المميز من عدسة</p>
              </div>
            </div>
            <Link to="/blog" className={styles.viewAllBtn}>
               عرض الكل <i className="fa-solid fa-arrow-left me-2"></i>
            </Link>
          </div>

          <Row className="g-4">
            {relatedPosts.map((post) => (
              <Col lg={4} md={6} key={post.id}>
                <Link to={`/blog/${post.id}`} className="text-decoration-none">
                  <div className={styles.relatedCard}>
                    <div className={styles.relatedImgWrapper}>
                      <img src={post.image} alt={post.title} />
                      <span className={styles.relatedBadge}>{post.category}</span>
                      
                      <div className={styles.relatedContentOverlay}>
                        <h4 className={styles.relatedTitle}>{post.title}</h4>
                        <div className="d-flex align-items-center justify-content-between">
                          <div className="d-flex align-items-center gap-2">
                            <img src={post.author?.avatar} alt="" className={styles.smallAvatar} />
                            <span className="text-white-50 small">{post.author?.name}</span>
                          </div>
                          <span className="text-white-50 small">{post.readTime}</span>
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
    </div>
  );
}
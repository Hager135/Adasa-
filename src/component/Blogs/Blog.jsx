import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Container, Row, Col } from 'react-bootstrap';
import styles from './Blog.module.css';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState("جميع المقالات");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('/data.json');
        const data = response.data[0];
        setPosts(data.posts || []);
        setCategories(data.categories || []);
      } catch (error) {
        console.error("حدث خطأ أثناء جلب البيانات:", error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get('category');
    
    if (categoryParam) {
      setActiveCat(categoryParam);
      setTimeout(() => {
        window.scrollTo({ top: 400, behavior: 'smooth' });
      }, 100);
    } else {
      setActiveCat("جميع المقالات");
    }
  }, [location.search]);


  const filteredPosts = posts.filter(post => {
    const matchesCategory = activeCat === "جميع المقالات" || post.category === activeCat;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCat, searchQuery]);

  return (
    <div className={styles.blogWrapper}>
      <section className={`${styles.heroWrapper}`}>
        <Container className="text-center mt-auto mb-auto">
          <div className={`${styles.badgeWrapper} mb-4`}>
            <span className={styles.badgeDots}>••</span>
            <span className={styles.badgeText}>مدونتنا</span>
          </div>
          <h1 className={`${styles.mainTitle} mb-3`}>
            استكشف <span className={styles.orangeText}> مقالاتنا</span>
          </h1>
          <p className={`${styles.subTitle} mx-auto fs-4 mb-3`}>
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </Container>

        <div className={`${styles.subHeader} sticky-top`}>
          <Container className="d-flex align-items-center justify-content-between py-3 flex-wrap gap-3">
            <div className={styles.searchWrapper}>
              <i className="fa-solid fa-magnifying-glass"></i>
              <input 
                type="text" 
                placeholder="ابحث في المقالات..." 
                className={styles.searchInput} 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
              />
            </div>
            <div className="d-flex gap-2 flex-wrap justify-content-center">
              <button 
                onClick={() => setActiveCat("جميع المقالات")} 
                className={`${styles.filterBtn} ${activeCat === "جميع المقالات" ? styles.active : ''}`}
              >
                جميع المقالات
              </button>
              {categories.map((cat, index) => (
                <button 
                  key={cat.id || index} 
                  onClick={() => setActiveCat(cat.name)} 
                  className={`${styles.filterBtn} ${activeCat === cat.name ? styles.active : ''}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </Container>
        </div>
      </section>

      <Container className="pt-5">
        <div className="d-flex justify-content-between align-items-center mb-5 text-white">
          <h6 className={styles.grayText}>عرض <span className='color:white'>{filteredPosts.length}</span> مقالات</h6>
          <div className="d-flex gap-2">
            <button className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.activeView : ''}`}onClick={() => setViewMode('grid')}>
              <i className="fa-solid fa-grip"></i>
            </button>
            <button className={`${styles.viewBtn} ${viewMode === 'list' ? styles.activeView : ''}`}onClick={() => setViewMode('list')}>
              <i className="fa-solid fa-list"></i>
            </button>
          </div>
        </div>

        <Row className="g-4">
  {currentPosts.map((post) => (
    <React.Fragment key={post.id}>
      {viewMode === 'grid' ? (
        <Col lg={4} md={6}>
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
      ) : (
        <Col xs={12}>
          <Link to={`/blog/${post.id}`} className="text-decoration-none">
            <div className={styles.cardWrapper}>
              <Row className="g-0 align-items-stretch">
                <Col md={6} className="position-relative">
                  <span className={styles.featuredBadge}>
                    <i className="fa-solid fa-star ms-1"></i> مميز
                  </span>
                  <img src={post.image} alt={post.title} className={styles.articleImg} />
                </Col>

                <Col md={6} className="p-4 p-lg-5 text-end d-flex flex-column justify-content-center">
                  <div className="d-flex justify-content-start gap-3 mb-3">
                    <span className={styles.categoryBadge}>{post.category}</span>
                    <span className="text-secondary small">
                      <i className="far fa-clock ms-1"></i> {post.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-white fw-bold mb-3 fs-2">{post.title}</h3>
                  <p className="text-secondary mb-4">{post.excerpt}</p>
                  
                  <div className="d-flex align-items-center justify-content-between mt-auto pt-5">
                    <div className="d-flex align-items-center gap-2">
                      <img src={post.author?.avatar} alt="" className={styles.authorImg} />
                      <div className="text-end">
                        <h6 className="text-white mb-0 small">{post.author?.name}</h6>
                        <h6 className='mt-2' style={{fontSize: '12px' , color:'#737373'}}>{post.date}</h6>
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
      )}
    </React.Fragment>
  ))}
        </Row>

        {totalPages > 1 && (
          <div className={styles.paginationSection}>
            <div className={styles.paginationWrapper}>
              <button 
                className={styles.pageArrow} 
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => prev + 1)}
              > <i className="fa-solid fa-chevron-right"></i> </button>

              {[...Array(totalPages)].map((_, i) => (
                <button 
                  key={i} 
                  className={`${styles.pageNumber} ${currentPage === i + 1 ? styles.activePage : ''}`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}

              <button 
                className={styles.pageArrow}
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
              > <i className="fa-solid fa-chevron-left"></i> </button>
            </div>
            <p className={styles.pageInfoText}>صفحة {currentPage} من {totalPages}</p>
          </div>
        )}
      </Container>
    </div>
  );
}



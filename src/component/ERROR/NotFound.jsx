import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';

export default function NotFound() {
  return (
    <Container className="d-flex flex-column align-items-center justify-content-center text-center text-white" style={{ minHeight: '80vh' }}>
      <div className="mb-4">
        <img 
          src="/logo-GdqARQRt.png" 
          alt="logo" 
          style={{ width: '150px', height: 'auto', objectFit: 'contain' }} 
        />
      </div>
      
      <h1 className="display-1 fw-bold mb-3" style={{ color: '#ff4d00' }}>404</h1>
      <h2 className="mb-4">عذراً، هذه العدسة لا ترى شيئاً!</h2>
      <p className="text-secondary mb-5 fs-5 px-3" style={{ maxWidth: '600px' }}>
        الصفحة التي تبحث عنها غير موجودة أو تم نقلها لمسار آخر. تأكد من صحة الرابط أو عد للمعرض الرئيسي.
      </p>
      
      <Button 
        as={Link} 
        to="/" 
        className="rounded-pill px-5 py-3 fw-bold" 
        style={{ backgroundColor: '#ff4d00', border: 'none' }}
      >
        العودة للرئيسية
      </Button>
    </Container>
  );
}
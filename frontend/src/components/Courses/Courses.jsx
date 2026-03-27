// frontend/src/components/Courses/Courses.jsx
import React from 'react';
import './Courses.css';

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: 'Tus Primeros Pasos En El Hacking',
      description: 'Si quieres convertirte en un experto, con este curso ni se te ocurra gastarte ni un céntimo. Pero si quieres aprender lo básico para no quedarte perdido cuando se hable de hacking, Kali Linux o ataques… entonces sí, esto te sirve. Es una toma de contacto rápida y sin humo. En unas 2 horas vas a entender cómo funciona todo esto por dentro.',
      price: 'Próximamente disponible',
      originalPrice: '',
      discount: 'Básico',
      duration: '2 horas',
      level: 'Principiante',
      features: [
        'Qué es el hacking realmente',
        'Instalar Kali Linux',
        'Primeros pasos en Linux',
        'Comandos básicos en terminal',
        'Cómo moverte por el sistema sin liarte',
        'Qué herramientas existen y para qué sirven',
        'Fases del hacking (reconocimiento pasivo y activo)',
        'Qué es el escaneo y para qué sirve',
        'Conceptos básicos de redes aplicados al hacking',
        'Cómo piensa un atacante',
        'Errores típicos cuando empiezas (y cómo evitarlos)'
      ],
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      storeLink: '#',
      color: 'rgba(68, 68, 255, 0.1)'
    }
  ];

  return (
    <div className="courses-page">
      {/* Hero Section */}
      <section className="courses-hero">
        <div className="courses-hero-content">
          <h1 className="courses-title">
            Cursos <span className="red-text">Premium</span>
          </h1>
          <p className="courses-subtitle">
            Formación especializada en ciberseguridad con proyectos reales
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="courses-section">
        <div className="courses-container">
          <div className="courses-grid">
            {courses.map(course => (
              <div key={course.id} className="course-card">
                {/* Course Image */}
                <div className="course-image-container">
                  <div 
                    className="course-image-placeholder"
                    style={{ 
                      backgroundImage: `url(${course.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundColor: course.color,
                      borderColor: 'rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    <span className="course-image-text">{course.title}</span>
                  </div>
                  <div className="course-discount">{course.discount}</div>
                </div>

                {/* Course Info */}
                <div className="course-info">
                  <h3 className="course-title">{course.title}</h3>
                  <p className="course-description">{course.description}</p>
                  
                  <div className="course-details">
                    <div className="detail">
                      <span className="detail-label">Duración:</span>
                      <span className="detail-value">{course.duration}</span>
                    </div>
                    <div className="detail">
                      <span className="detail-label">Nivel:</span>
                      <span className="detail-value">{course.level}</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="course-features">
                    {course.features.map((feature, index) => (
                      <li key={index} className="feature-item">
                        <span className="feature-icon">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price Section */}
                  <div className="course-price-section">
                    <div className="price-container">
                      {course.originalPrice && (
                        <span className="original-price">{course.originalPrice}</span>
                      )}
                      <span className="current-price">{course.price}</span>
                    </div>
                    
                    {/* Store Button - Disabled */}
                    <a 
                      href={course.storeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="store-button store-button-disabled"
                      onClick={(e) => e.preventDefault()}
                    >
                      Comprar
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
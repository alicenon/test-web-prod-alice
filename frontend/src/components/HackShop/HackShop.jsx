// frontend/src/components/HackShop/HackShop.jsx
import React from 'react';
import './HackShop.css';

const HackShop = () => {
  const products = [
    {
      id: 1,
      name: 'Flipper Zero',
      description: 'Dispositivo multiusos para pentesting WiFi, RFID, Bluetooth, GPIO y más',
      price: '€239',
      image: 'https://guide-images.cdn.ifixit.com/igi/U1Efu5HFLrsNXGe2.medium',
      amazonLink: 'https://amzn.to/4qyBCVR',
      category: 'Hardware',
      categoryClass: 'category-hardware',
      badge: 'amazon',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Raspberry Pi 4',
      description: 'Mini ordenador perfecto para lab de pentesting y proyectos DIY',
      price: '€74',
      image: 'https://www.domoticalia.es/5542-large_default/Raspberry-Pi-4-Model-B-4GB-SDRAM.jpg',
      amazonLink: 'https://amzn.to/4qeyb78',
      category: 'Hardware',
      categoryClass: 'category-hardware',
      badge: 'amazon',
      rating: 4.2
    },
    {
      id: 3,
      name: 'Hacking: The Art of Exploitation',
      description: 'Libro clásico de hacking con ejercicios prácticos en C',
      price: '€42',
      image: 'https://is1-ssl.mzstatic.com/image/thumb/Publication125/v4/72/86/58/728658ca-6f1b-b349-4d4c-8aa284308ac1/9781593273385.jpg/1200x675wz.jpg',
      amazonLink: 'https://amzn.to/4bdS1KS',
      category: 'Libros',
      categoryClass: 'category-books',
      badge: 'amazon',
      rating: 4.6
    },
    {
      id: 4,
      name: 'USB Rubber Ducky',
      description: 'Dispositivo de penetración que emula teclado USB para inyección de comandos',
      price: '€213',
      image: 'https://www.nicepng.com/png/detail/130-1308838_hquc9oh-rubber-ducky-usb.png',
      amazonLink: 'https://amzn.to/44TvNdr',
      category: 'Hardware',
      categoryClass: 'category-hardware',
      badge: 'amazon',
      rating: 3.4
    },
    {
      id: 5,
      name: 'The Web Application Hacker\'s Handbook',
      description: 'Guía definitiva para encontrar y explotar vulnerabilidades web',
      price: '€44',
      image: 'https://m.media-amazon.com/images/I/51mzEbU-nBL.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg',
      amazonLink: 'https://amzn.to/3YGbLQ9',
      category: 'Libros',
      categoryClass: 'category-books',
      badge: 'amazon',
      rating: 4.6
    },
    {
      id: 6,
      name: 'Hak5 WiFi Pineapple',
      description: 'Herramienta profesional para auditorías WiFi y pruebas de seguridad',
      price: '€403',
      image: 'https://rf-market.fr/3984-large_default/hak5-wifi-pineapple-mark-vii.jpg',
      amazonLink: 'https://amzn.to/4qf2iLq',
      category: 'Hardware',
      categoryClass: 'category-hardware',
      badge: 'amazon',
      rating: 4.4
    },
    {
      id: 7,
      name: 'Practical Malware Analysis',
      description: 'Aprende a analizar, depurar y desinfectar malware',
      price: '€46',
      image: 'https://is1-ssl.mzstatic.com/image/thumb/Publication118/v4/06/f7/1e/06f71ea2-ea4c-459b-499a-7a8bec108557/9781593274306.jpg/1200x600wz.png',
      amazonLink: 'https://amzn.to/4pmSWvY',
      category: 'Libros',
      categoryClass: 'category-books',
      badge: 'amazon',
      rating: 4.8
    },
    {
      id: 8,
      name: 'Alfa AWUS036ACH',
      description: 'Adaptador WiFi de largo alcance para auditorías de seguridad',
      price: '€67',
      image: 'https://images-na.ssl-images-amazon.com/images/I/61xeyQJaT8L._UL500_.jpg',
      amazonLink: 'https://amzn.to/4qEqw1K',
      category: 'Hardware',
      categoryClass: 'category-hardware',
      badge: 'amazon',
      rating: 4.3
    },
    {
      id: 9,
      name: 'Proton Mail',
      description: 'Correo electrónico encriptado end-to-end con 15GB de almacenamiento',
      price: '€3.00/mes',
      originalPrice: '€4.99/mes',
      discount: '40%',
      image: 'https://www.getmailbird.com/assets/imgs/logos/clearbit/protonmail.com.png',
      amazonLink: 'https://go.getproton.me/aff_c?offer_id=7&aff_id=11992',
      category: 'Privacidad',
      categoryClass: 'category-privacy',
      badge: 'proton',
      rating: null
    },
    {
      id: 10,
      name: 'Proton VPN ',
      description: 'VPN de alta velocidad con servidores seguros y sin registro de datos',
      price: '€3.59/mes',
      originalPrice: '€9.99/mes',
      discount: '64%',
      image: 'https://play-lh.googleusercontent.com/hferjPeJ9_aWi_r5t8L0qOAwU4ZWAyduYmRkYodJOylRKwOxPI_117GzVSkAnhaNOw',
      amazonLink: 'https://go.getproton.me/aff_c?offer_id=26&aff_id=11992',
      category: 'Privacidad',
      categoryClass: 'category-privacy',
      badge: 'proton',
      rating: null
    },
    {
      id: 11,
      name: 'Proton Drive',
      description: 'Almacenamiento en la nube encriptado con 200GB y sincronización segura',
      price: '€2.99/mes',
      originalPrice: '€4.99/mes',
      discount: '40%',
      image: 'https://avatars.githubusercontent.com/u/125974612?s=280&v=4',
      amazonLink: 'https://go.getproton.me/aff_c?offer_id=43&aff_id=11992',
      category: 'Privacidad',
      categoryClass: 'category-privacy',
      badge: 'proton',
      rating: null
    },
    {
      id: 12,
      name: 'Proton Pass',
      description: 'Suite completa: Mail, VPN, Drive, Pass y más con descuento especial',
      price: '€2.49/mes',
      originalPrice: '€4.99/mes',
      discount: '50%',
      image: 'https://avatars.githubusercontent.com/u/124775790?s=280&v=4',
      amazonLink: 'https://go.getproton.me/aff_c?offer_id=38&aff_id=11992',
      category: 'Privacidad',
      categoryClass: 'category-privacy',
      badge: 'proton',
      rating: null
    }
  ];

  return (
    <div className="hackshop-page">
      {/* Hero Section */}
      <section className="hackshop-hero">
        <div className="hackshop-hero-content">
          <h1 className="hackshop-title">
            Hack<span className="red-text">Shop</span>
          </h1>
          <p className="hackshop-subtitle">
            Herramientas, libros, hardware y software de privacidad para hackers éticos
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="hackshop-section">
        <div className="hackshop-container">
          <div className="hackshop-header">
            <h2 className="section-title">Productos Recomendados</h2>
            <p className="section-subtitle">
              Equipamiento profesional para tu laboratorio de hacking y privacidad - Con descuentos exclusivos
            </p>
          </div>

          <div className="hackshop-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                {/* Product Image */}
                <div className="product-image-container">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="product-img"
                  />
                  <div className={`product-category ${product.categoryClass}`}>
                    {product.category}
                  </div>
                  
                  {/* Mostrar rating para Amazon, descuento para Proton */}
                  {product.badge === 'amazon' && product.rating && (
                    <div className="product-rating">
                      ⭐ {product.rating}
                    </div>
                  )}
                  
                  {product.badge === 'proton' && product.discount && (
                    <div className="product-discount-badge">
                      -{product.discount}
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  
                  <div className="product-price-section">
                    <div className="product-price">
                      <span className="price-current">
                        {product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="price-discount">{product.originalPrice}</span>
                      )}
                    </div>
                    <span className={product.badge === 'proton' ? 'proton-badge' : 'amazon-badge'}>
                      {product.badge === 'proton' ? 'Proton' : 'Amazon'}
                    </span>
                  </div>

                  {/* Button según el tipo de producto */}
                  <a 
                    href={product.amazonLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={product.badge === 'proton' ? 'proton-button' : 'amazon-button'}
                  >
                    <span className="button-text">
                      {product.badge === 'proton' ? 'Obtener Descuento' : 'Ver Oferta'}
                    </span>
                    <span className="button-icon">
                      {product.badge === 'proton' ? '🔒' : '🛒'}
                    </span>
                  </a>
                  
                  <div className="affiliate-notice">
                    * {product.badge === 'proton' ? 'Enlace de afiliado con descuento' : 'Link de afiliado'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section - SIN ROJO */}
      <section className="hackshop-info">
        <div className="info-content">
          <h2>¿Por qué comprar aquí?</h2>
          <p>
            Todos los productos son cuidadosamente seleccionados por la comunidad hacker.<br/>
            Accede a descuentos exclusivos mediante nuestros enlaces de afiliado.
          </p>
          <div className="features">
            <div className="feature">
              <span className="feature-icon">💰</span>
              <span className="feature-text">Descuentos exclusivos</span>
            </div>
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <span className="feature-text">Enlaces verificados</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🔒</span>
              <span className="feature-text">Productos testeados</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🛡️</span>
              <span className="feature-text">Privacidad garantizada</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HackShop;
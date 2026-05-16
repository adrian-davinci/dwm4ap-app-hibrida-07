import React from 'react';
import Card from '../components/Card';

const PRODUCTOS_STARBUCKS = [
  { id: 1, nombre: "Lattes", categoria: "Cafés Calientes", descripcion: "El café latte caliente de Starbucks es una bebida clásica elaborada con su espresso intenso y característico, combinado con leche vaporizada suave y sedosa..." },
  { id: 2, nombre: "Cappuccinos", categoria: "Cafés Calientes", descripcion: "El Cappuccino de Starbucks es una bebida caliente clásica que combina espresso intenso con leche vaporizada y una capa gruesa de espuma..." },
  { id: 3, nombre: "Flat White", categoria: "Cafés Calientes", descripcion: "El Flat White de Starbucks es una bebida caliente de café intenso, elaborada con shots de ristretto y leche entera vaporizada..." },
  { id: 4, nombre: "Americanos", categoria: "Cafés Calientes", descripcion: "El Caffè Americano de Starbucks es una bebida caliente clásica que combina shots de espresso intenso con agua caliente..." },
  { id: 5, nombre: "Macchiatos", categoria: "Cafés Calientes", descripcion: "Particularmente el famoso Caramel Macchiato, es una bebida elaborada con leche al vapor, jarabe de vainilla, espresso y salsa de caramelo..." },
  { id: 8, nombre: "Shaken Espresso", categoria: "Cafés Fríos", descripcion: "Espresso agitado con hielo y un toque de endulzante, logrando una emulsión fría y espumosa..." },
  { id: 9, nombre: "Capuccino Frío", categoria: "Cafés Fríos", descripcion: "Proporciones iguales de espresso, leche líquida y una espuma de leche muy espesa y aireada..." },
  { id: 16, nombre: "Cold Brew", categoria: "Cafés Fríos", descripcion: "Infusionada en frío durante 20 horas con granos 100% arábica de Nariño, Colombia, y África Oriental..." },
  { id: 18, nombre: "Caramel Frappuccino", categoria: "Frappuccinos", descripcion: "Bebida fría con caramelo y café. Perfil de sabor: Dulce y cremoso. Ideal para quienes disfrutan sabores dulces." }
];

function Home() {
  return (
    <main>
      {/* BANNER */}
      <section className="banner-starbucks position-relative text-center text-white">
        <img src="/img/banner/starbucks_banner.jpg" className="img-fluid w-100" alt="Banner Starbucks" />
        <div className="banner-contenido position-absolute top-50 start-50 translate-middle">
          <p className="subtitulo mb-2">ENCONTRÁ EL CAFÉ PARA VOS</p>
          <h1 className="titulo-banner text-dark">Starbucks<sup>®</sup> at Home Argentina</h1>
          <p class="descripcion-banner">Disfrutá de los cafés Starbucks<sup>®</sup> que te gustan, en nuestros lugares o en tu casa</p>
          <a href="#cafes" className="btn btn-success rounded-pill mt-3">Descubrí nuestros cafés</a>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section id="cafes" className="productos-container">
        <div className="container-starbucks py-4 text-center">
          <p className="subtitulo-categorias mb-2">Nuestra selección premium</p>
          <h2 className="titulo-seccion">Menú Starbucks<sup>®</sup></h2>
        </div>

        <div className="container px-4">
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4" id="productos-grid">
            {PRODUCTOS_STARBUCKS.map((producto) => {
              
              const numeroImagen = producto.id <= 5 ? producto.id : (producto.id % 5) + 1;
              const rutaImagen = `/img/caffes/capuchinos/${numeroImagen}.png`;

              return (
                <div className="col" key={producto.id}>
                  
                  {/* Componente Card */}
                  <Card 
                    nombre={producto.nombre} 
                    categoria={producto.categoria}
                    imagen={rutaImagen}
                  >
                    <p className="card-text text-muted small">{producto.descripcion}</p>
                    <button className="btn btn-sm btn-outline-success rounded-pill px-4 mt-2">
                      <i className="bi bi-heart me-2"></i>Favorito
                    </button>
                  </Card>

                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
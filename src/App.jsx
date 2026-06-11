import { useState } from 'react';
import './App.css'; 

import img1 from './Img/image.png';
import img2 from './Img/image2.png';
import img3 from './Img/image3.png';
import img4 from './Img/image4.png';
import img5 from './Img/image5.png';

export default function App() {
  const [seccionActiva, setSeccionActiva] = useState('bienvenida');

  return (
    <div className="contenedor-sitio">
      <header>
        <h1>Examen Final de Andy Deynor Coaricona Mamani (parte 1)</h1>
      </header>

      <nav>
        <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>MENU</div>
        <button 
          className={`btn-menu ${seccionActiva === 'bienvenida' ? 'active' : ''}`} 
          onClick={() => setSeccionActiva('bienvenida')}
        >
          Bienvenida
        </button>
        <button 
          className={`btn-menu ${seccionActiva === 'perfil' ? 'active' : ''}`} 
          onClick={() => setSeccionActiva('perfil')}
        >
          Perfil
        </button>
      </nav>

      <main>
        {seccionActiva === 'bienvenida' && (
          <section id="bienvenida" className="contenido-seccion activa">
            <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
              
              <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="0" className="active"></button>
                <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="1"></button>
                <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="2"></button>
                <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="3"></button>
                <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="4"></button>
              </div>

              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img src={img1} className="d-block w-100" alt="Imagen 1" />
                </div>
                <div className="carousel-item">
                  <img src={img2} className="d-block w-100" alt="Imagen 2" />
                </div>
                <div className="carousel-item">
                  <img src={img3} className="d-block w-100" alt="Imagen 3" />
                </div>
                <div className="carousel-item">
                  <img src={img4} className="d-block w-100" alt="Imagen 4" />
                </div>
                <div className="carousel-item">
                  <img src={img5} className="d-block w-100" alt="Imagen 5" />
                </div>
              </div>

              <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                <span className="carousel-control-prev-icon"></span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                <span className="carousel-control-next-icon"></span>
              </button>

            </div>
          </section>
        )}

        {seccionActiva === 'perfil' && (
          <section id="perfil" className="contenido-seccion activa">
            <div className="grilla-letra-a">
              <div className="bloque-amarillo" style={{ gridRow: '1', gridColumn: '1 / 6' }}></div>
              <div className="bloque-amarillo" style={{ gridRow: '2', gridColumn: '1' }}></div>
              <div className="bloque-vacio" style={{ gridRow: '2', gridColumn: '2 / 5' }}></div>
              <div className="bloque-amarillo" style={{ gridRow: '2', gridColumn: '5' }}></div>
              <div className="bloque-amarillo" style={{ gridRow: '3', gridColumn: '1 / 6' }}></div>
              <div className="bloque-amarillo" style={{ gridRow: '4', gridColumn: '1' }}></div>
              <div className="bloque-vacio" style={{ gridRow: '4', gridColumn: '2 / 5' }}></div>
              <div className="bloque-amarillo" style={{ gridRow: '4', gridColumn: '5' }}></div>
              <div className="bloque-amarillo" style={{ gridRow: '5', gridColumn: '1' }}></div>
              <div className="bloque-vacio" style={{ gridRow: '5', gridColumn: '2 / 5' }}></div>
              <div className="bloque-amarillo" style={{ gridRow: '5', gridColumn: '5' }}></div>
            </div>
          </section>
        )}
      </main>

      <aside>
        <h3>Publicidad</h3>
        <img 
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBlWSBNTlfz8IZOyk-rygyXo2rjfs1NSoPRCW5G0z9Spo6ZFPOUJ7fd8DeoiSaEs3CPZh61CmLRgOohfmKM8O3jTm4fgLLh3Z4rMyoOpjZ&s=10" 
          height="450" 
          alt="Publicidad" 
        />
      </aside>

      <footer>
        Diseñado por: Andy Deynor Coaricona Mamani, 2026
      </footer>
    </div>
  );
}
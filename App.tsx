import React, { useState, useEffect } from 'react';
import { Page, MenuItem } from './types';
import { menuItems } from './data';
import ReservationModal from './components/ReservationModal';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);

  // Gallery filters and lightbox
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  const navigateTo = (page: Page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLightbox = (imageUrl: string) => {
    setLightboxImage(imageUrl);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxImage('');
    document.body.style.overflow = 'unset';
  };

  // Close lightbox on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxOpen) {
        closeLightbox();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [lightboxOpen]);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-white antialiased transition-colors duration-200">

      {/* Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/5 dark:bg-[#221311]/60 border-b border-gray-200/10 dark:border-[#482723]/30">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-10 py-3">
          <header className="flex items-center justify-between whitespace-nowrap">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('home')}>
              <div className="size-8 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">restaurant</span>
              </div>
              <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] uppercase">Lumière</h2>
            </div>
            <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
              <nav className="flex items-center gap-9">
                <button
                  onClick={() => navigateTo('home')}
                  className={`text-sm font-medium leading-normal transition-colors ${activePage === 'home' ? 'text-primary' : 'text-gray-200 hover:text-primary'}`}
                >
                  Inicio
                </button>
                <button
                  onClick={() => navigateTo('menu')}
                  className={`text-sm font-medium leading-normal transition-colors ${activePage === 'menu' ? 'text-primary' : 'text-gray-200 hover:text-primary'}`}
                >
                  Menú
                </button>
                <button
                  onClick={() => navigateTo('gallery')}
                  className={`text-sm font-medium leading-normal transition-colors ${activePage === 'gallery' ? 'text-primary border-b-2 border-primary pb-0.5' : 'text-gray-200 hover:text-primary'}`}
                >
                  Experiencia
                </button>
                <button
                  onClick={() => navigateTo('location')}
                  className={`text-sm font-medium leading-normal transition-colors ${activePage === 'location' ? 'text-primary' : 'text-gray-200 hover:text-primary'}`}
                >
                  Ubicación
                </button>
                <button
                  onClick={() => navigateTo('galeria')}
                  className={`text-sm font-medium leading-normal transition-colors ${activePage === 'galeria' ? 'text-primary border-b-2 border-primary pb-0.5' : 'text-gray-200 hover:text-primary'}`}
                >
                  Galería
                </button>
              </nav>
              <button
                onClick={() => setReservationOpen(true)}
                className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary hover:bg-red-700 transition-colors text-white text-sm font-bold leading-normal tracking-wide shadow-lg shadow-primary/30"
              >
                <span className="truncate">Reservar Mesa</span>
              </button>
            </div>
            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          </header>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#221311] border-b border-[#482723] animate-fade-in-up shadow-2xl">
            <div className="flex flex-col p-6 gap-4">
              <button onClick={() => navigateTo('home')} className="text-left text-gray-200 hover:text-primary">Inicio</button>
              <button onClick={() => navigateTo('menu')} className="text-left text-gray-200 hover:text-primary">Menú</button>
              <button onClick={() => navigateTo('gallery')} className="text-left text-gray-200 hover:text-primary">Experiencia</button>
              <button onClick={() => navigateTo('location')} className="text-left text-gray-200 hover:text-primary">Ubicación</button>
              <button onClick={() => navigateTo('galeria')} className="text-left text-gray-200 hover:text-primary">Galería</button>
              <button
                onClick={() => { setReservationOpen(true); setMobileMenuOpen(false); }}
                className="bg-primary text-center py-3 rounded-full font-bold mt-2 text-white"
              >
                Reservar Mesa
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Content Wrapper */}
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden pt-16">

        {/* HOME PAGE CONTENT */}
        {activePage === 'home' && (
          <div className="animate-fade-in-up">
            {/* Hero Section */}
            <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center bg-surface-dark overflow-hidden">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 w-full h-full z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background-dark z-10"></div>
                <img
                  alt="Dark moody fine dining restaurant interior with warm lighting"
                  className="w-full h-full object-cover object-center opacity-90 animate-slow-zoom"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfgsdZfzzH8kDqwx6JqWvYMqNWs0UPBm224tMLvR4z7atOZfZ905NenNbnWtsaBQ78hjFK_Le1_BjdnIPG1zr9YccVEHRq_Zc-Yo9opa8Hlanl8yRPgwvfg8ZAkjlvYRwgm9mOMrBDgLPhCeT-veygfcIZbEzfppwC0rQxwzRTT0RLWM15gCx6iNeZ_1UZUzsiVZs2GuF2BkY8R8eaJnlFY_njyu8hbJt9eFUqvJ_7s4Z63rBY5tXneoqqjuOaemfOY5YNRzHRXw"
                />
              </div>
              <div className="relative z-20 layout-content-container flex flex-col max-w-5xl px-4 md:px-10 w-full text-center">
                <div className="flex flex-col gap-6 items-center">
                  <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm animate-fade-in-up">Desde 1982</span>
                  <h1 className="text-white text-5xl md:text-7xl font-light leading-tight tracking-[-0.02em] drop-shadow-lg max-w-3xl mx-auto">
                    Prueba lo <span className="font-bold italic text-primary/90">Extraordinario</span>
                  </h1>
                  <h2 className="text-gray-200 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto drop-shadow-md">
                    Un viaje culinario a través de la tradición y la innovación, elaborado para el paladar moderno en una atmósfera inolvidable.
                  </h2>
                  <div className="flex flex-wrap gap-4 justify-center mt-8">
                    <button
                      onClick={() => setReservationOpen(true)}
                      className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-primary hover:bg-red-700 text-white text-base font-bold transition-all transform hover:-translate-y-1 shadow-lg shadow-primary/25"
                    >
                      <span className="mr-2 material-symbols-outlined text-[20px]">calendar_today</span>
                      <span>Reservar Mesa</span>
                    </button>
                    <button className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 border border-white/20 hover:border-white/50 bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white text-base font-bold transition-all">
                      <span className="mr-2 material-symbols-outlined text-[20px]">chat</span>
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
              {/* Scroll Indicator */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
                <span className="material-symbols-outlined text-4xl">keyboard_arrow_down</span>
              </div>
            </section>

            {/* Highlights / Quick Access Section */}
            <section className="w-full bg-background-dark py-16 px-4 md:px-10">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col gap-4 mb-12 text-center md:text-left">
                  <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight">
                    Destacados
                  </h2>
                  <p className="text-gray-400 text-base max-w-2xl">Acceso rápido a lo más importante.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Card 1 */}
                  <div className="group relative flex flex-col gap-4 p-8 rounded-xl bg-surface-dark border border-white/5 hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="material-symbols-outlined text-8xl text-primary">restaurant</span>
                    </div>
                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <span className="material-symbols-outlined">restaurant_menu</span>
                    </div>
                    <div className="flex flex-col gap-2 relative z-10">
                      <h3 className="text-white text-xl font-bold">Menú de Temporada</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">Explore la selección de platos curada por nuestro chef con ingredientes frescos de origen local.</p>
                    </div>
                    <button onClick={() => navigateTo('menu')} className="mt-2 text-primary text-sm font-bold uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all text-left">
                      Ver Menú <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                  {/* Card 2 */}
                  <div className="group relative flex flex-col gap-4 p-8 rounded-xl bg-surface-dark border border-white/5 hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="material-symbols-outlined text-8xl text-primary">wine_bar</span>
                    </div>
                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <span className="material-symbols-outlined">wine_bar</span>
                    </div>
                    <div className="flex flex-col gap-2 relative z-10">
                      <h3 className="text-white text-xl font-bold">El Ambiente</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">Sumérjase en nuestro galardonado diseño interior que equilibra la elegancia moderna con el confort atemporal.</p>
                    </div>
                    <button onClick={() => navigateTo('gallery')} className="mt-2 text-primary text-sm font-bold uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all text-left">
                      Galería <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                  {/* Card 3 */}
                  <div className="group relative flex flex-col gap-4 p-8 rounded-xl bg-surface-dark border border-white/5 hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="material-symbols-outlined text-8xl text-primary">location_on</span>
                    </div>
                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div className="flex flex-col gap-2 relative z-10">
                      <h3 className="text-white text-xl font-bold">Nuestra Ubicación</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">Situado en el corazón del centro de la ciudad, ofreciendo fácil acceso y valet parking para todos nuestros huéspedes.</p>
                    </div>
                    <button onClick={() => navigateTo('location')} className="mt-2 text-primary text-sm font-bold uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all text-left">
                      Cómo Llegar <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Signature Dish Feature */}
            <section className="w-full py-16 px-4 md:px-10 bg-[#221311]">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-12 rounded-2xl bg-[#2a1715] p-6 lg:p-0 overflow-hidden shadow-2xl">
                  <div className="w-full lg:w-3/5 h-[300px] lg:h-[500px] relative overflow-hidden rounded-xl lg:rounded-none lg:rounded-l-2xl">
                    <img
                      alt="Exquisite plating of grilled red snapper with citrus garnish on dark ceramic plate"
                      className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-110"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAahJ4JtEtJTUx0yFbZQ967m4WGk2EJwuhb5k-k4feCZTQV9--TQdrFRN7kxZU_FozRvwaxpRWlIrGIillb2uGhrBTeXAt8N4OqBe1GaqGSM1-K0ImmaCF9WxEgBrDNnG-AnEvChammTD2BPNTsIaTi1Ve7hQfHloqmr1S8ukB9hPJt_fdL2X5eDvJBSm_sutGA3bDZRXBOW3VVlltwH7afkS0H-udpbc7rNRSUJS0dP26E3P9mCGTkRa3FngNo_2KOINEDy_XagQ"
                    />
                  </div>
                  <div className="w-full lg:w-2/5 flex flex-col justify-center gap-6 lg:pr-12 lg:py-12">
                    <div className="flex flex-col gap-2">
                      <span className="text-primary font-bold tracking-wider text-sm uppercase">Plato Insignia</span>
                      <h2 className="text-white text-3xl md:text-4xl font-display font-bold leading-tight">El Pargo Rojo</h2>
                    </div>
                    <p className="text-[#c99792] text-base font-light leading-relaxed">
                      Pargo del Atlántico recién pescado, sellado a la perfección con un delicado glaseado de cítricos. Servido sobre una cama de puré con trufa y decorado con micro vegetales de temporada. Un plato que define nuestro compromiso con el sabor.
                    </p>
                    <div className="flex items-center justify-between border-t border-white/10 pt-6 mt-2">
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-widest">Precio</p>
                        <p className="text-2xl text-white font-serif italic">$45</p>
                      </div>
                      <button
                        onClick={() => navigateTo('menu')}
                        className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary hover:bg-red-700 text-white text-sm font-medium transition-colors shadow-lg shadow-primary/20"
                      >
                        Ver Menú Completo
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* The Experience Grid */}
            <section className="w-full bg-background-dark py-20 px-4 md:px-10">
              <div className="max-w-7xl mx-auto flex flex-col gap-12">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-6">
                  <div className="flex flex-col gap-4 max-w-2xl">
                    <h2 className="text-white text-3xl md:text-5xl font-light">
                      La <span className="font-bold text-primary">Experiencia</span>
                    </h2>
                    <p className="text-gray-400 text-lg font-light leading-relaxed">
                      Descubra una filosofía culinaria donde cada ingrediente cuenta una historia. De la granja a la mesa, aseguramos la perfección en cada bocado.
                    </p>
                  </div>
                  <button onClick={() => navigateTo('gallery')} className="text-white border-b border-primary pb-1 hover:text-primary transition-colors text-left">
                    Conozca nuestra filosofía
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Item 1 */}
                  <div className="group cursor-pointer">
                    <div className="w-full h-64 overflow-hidden rounded-lg mb-4 relative">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                      <img
                        alt="Chef carefully plating a fine dining dish with tweezers"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvDH9U_NfkkMfFifXyUDpDvhaZTkDhbl_K6oPRG6IR6r2ssnieQW3FlWa8nq6Gj63NKjPmXf6jkTqKjQCMeTYTavrtYc8SX9XeGRnv2zxhSW43oEP65wZPwZHQ3_ndZR-luUDdOBfFFqtSS6StEme1oiVuuukGT56BEWZT-ZA_vEFHQPi1ha1-aaO_EvcAYiQxy_n_gdnGWixsuSoCk64MpRDi6WUyQiWEk-wmDG0lvkMmD64pFPydn6XKkVYwtPkUC_RP4gYBBw"
                      />
                    </div>
                    <h3 className="text-white text-xl font-medium mb-1 group-hover:text-primary transition-colors">Mesa del Chef</h3>
                    <p className="text-[#c99792] text-sm">Una experiencia gastronómica íntima con nuestro chef principal.</p>
                  </div>
                  {/* Item 2 */}
                  <div className="group cursor-pointer">
                    <div className="w-full h-64 overflow-hidden rounded-lg mb-4 relative">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                      <img
                        alt="Cocktails being prepared at a dimly lit luxurious bar"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCf39enAlW1-JkvcGZBU7noZ93jN31JT0QjEs5YtoKpWcTuVilR2VStiY16Ww4GZT8J-RktLYXJYjoNaxFeQbnJOMoAH55KHV6H-3SQw5NhSjsZhLvU9UAorRiVXJGiVHg5Qvp0JzRfvQHYbcnOTQumTsHP8GzewZ9qR7MfTpjtS41mY8rv3G3lAEs0xZThUcQqmqoj7hj2Iy3WiXpuLha6blQwU-FO4Ez5FFU_ZUwteR2wgxzN3IYwJzodkzp1bHclmlMZy0d_iQ"
                      />
                    </div>
                    <h3 className="text-white text-xl font-medium mb-1 group-hover:text-primary transition-colors">El Bar</h3>
                    <p className="text-[#c99792] text-sm">Cócteles de autor y una carta de vinos curada.</p>
                  </div>
                  {/* Item 3 */}
                  <div className="group cursor-pointer">
                    <div className="w-full h-64 overflow-hidden rounded-lg mb-4 relative">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                      <img
                        alt="Elegant private dining room with table setting for six"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjeZGvIaCv693cDqX3Uw6tOZx2RY9BhtKjA1oWnZZWGHnxlK5psonbJTNK2UuGMeWLshLNbs9S5UzDLIw-DtPUQezmegk5xDkd8Z8imtQWflJkgh2xXmb6hkF1LO0BhNH4j1aEcXOSriYdU9miehTaavvIFPWo1p5Sslvc1hYQJQVjtyTrgvCvgVTaTv6yBtSiMiLmXDyKygR4iiX2IcwpTM8F6V296GeGc837aU5z3i_YWt70MWIpPMBO90uzqXkn6FqjOwfiyQ"
                      />
                    </div>
                    <h3 className="text-white text-xl font-medium mb-1 group-hover:text-primary transition-colors">Cena Privada</h3>
                    <p className="text-[#c99792] text-sm">Espacios exclusivos para sus celebraciones especiales.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Location / Map Section */}
            <section className="w-full bg-[#221311] py-16 px-4 md:px-10 border-t border-white/5">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1 h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl relative grayscale hover:grayscale-0 transition-all duration-500">
                  {/* Placeholder for Map */}
                  <img
                    alt="Map view of city streets indicating location"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvDDWK-i7JW-bvWnLfRH9DxgVIjiFuyCx4NaLW-UR4tTwE4YVNSArSM-4-kCvM23zFB5o7ctgG4HaeC_3AiOcOfyU12Q1GrsFSeeaP6g8Jmb9AhpJ6F2SpY3nwUJ3Fml4S3Ezlmf_IGZa98QtmJ3diCPYjMEsEFbtjdHgJzQY_HBpzgTkdZggujxC6MiHQOJTkbLYnC2DKKFnwrooAEiZ8mdm0PxY9Cef6T1e3ZRR9KZHtVdrtRa8rgUz-cqAgm9YBuKg_VvqE6w"
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-primary text-white p-3 rounded-full shadow-lg animate-bounce">
                      <span className="material-symbols-outlined text-3xl">location_on</span>
                    </div>
                  </div>
                </div>
                <div className="order-1 lg:order-2 flex flex-col gap-8">
                  <div>
                    <span className="text-primary font-bold tracking-wider text-sm uppercase mb-2 block">Visítenos</span>
                    <h2 className="text-white text-3xl md:text-4xl font-bold mb-4">Ubicado en el Corazón de la Ciudad</h2>
                    <p className="text-gray-400 text-lg font-light">123 Avenida Culinaria, Distrito Metropolitano.<br />Valet parking disponible en la entrada.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-white font-bold mb-2 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-xl">schedule</span> Horarios
                      </h3>
                      <ul className="text-gray-400 space-y-1 text-sm">
                        <li className="flex justify-between"><span>Lun-Jue:</span> <span>17:00 - 22:00</span></li>
                        <li className="flex justify-between"><span>Vie-Sáb:</span> <span>17:00 - 23:00</span></li>
                        <li className="flex justify-between"><span>Domingo:</span> <span>16:00 - 21:00</span></li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-white font-bold mb-2 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-xl">call</span> Contacto
                      </h3>
                      <ul className="text-gray-400 space-y-1 text-sm">
                        <li>+1 (555) 123-4567</li>
                        <li>reservations@restaurantpremium.com</li>
                      </ul>
                    </div>
                  </div>
                  <button onClick={() => navigateTo('location')} className="self-start flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 border border-primary text-primary hover:bg-primary hover:text-white text-base font-bold transition-all">
                    Cómo Llegar
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* MENU PAGE */}
        {activePage === 'menu' && (
          <div className="animate-fade-in-up pb-20">
            {/* Hero Section */}
            <header className="relative h-[60vh] min-h-[500px] w-full flex items-center justify-center overflow-hidden">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 z-0 w-full h-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'linear-gradient(to bottom, rgba(34, 19, 17, 0.4) 0%, rgba(34, 19, 17, 0.8) 80%, rgba(34, 19, 17, 1) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAgx7Hb8yKjDz43-PY_rqZRGaYHLZZuNpPulLJlJhcnBHUr7I-WCwSQpyTkW57rMOYmZJ5blxQGyhLMNniSrxwS78K9OqOcmFkpMiACckXyqNtTZ3tkWFAqivRojoY7wC94_6swk9RyrBkuVZ_QdESsiIMEbkhVKsl1eKlgXnKUFelwut1O8nAj4PkRInLW_XCVtzwt5kouesgo1brUSgZPiyA0yPHKP5Els-70JKVDVi8Q4OkM1wA-lASEjMI0bj8N0Ppn5FC9Mw")' }}></div>
              <div className="relative z-10 flex flex-col items-center gap-6 text-center px-4 max-w-4xl animate-fade-in-up">
                <p className="text-primary font-bold tracking-[0.2em] text-sm uppercase">Prueba lo Extraordinario</p>
                <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight text-white drop-shadow-xl">
                  Menú de Degustación de Temporada
                </h1>
                <p className="text-gray-200 text-lg md:text-xl font-light max-w-2xl leading-relaxed">
                  Una sinfonía de sabores elaborada con pasión y precisión. Experimente la selección de nuestro chef de los mejores ingredientes de temporada.
                </p>
                <div className="mt-4 flex gap-4">
                  <a className="flex items-center gap-2 text-white border-b-2 border-primary pb-1 hover:text-primary transition-colors cursor-pointer" onClick={(e) => { e.preventDefault(); document.getElementById('starters')?.scrollIntoView({ behavior: 'smooth' }); }}>
                    Ver Categorías <span className="material-symbols-outlined text-sm">arrow_downward</span>
                  </a>
                </div>
              </div>
            </header>

            {/* Main Content Area */}
            <div className="flex flex-col lg:flex-row max-w-[1440px] mx-auto w-full px-4 lg:px-12 py-12 gap-12">
              {/* Sticky Sidebar Navigation (Desktop) / Horizontal Scroll (Mobile) */}
              <aside className="lg:w-1/5 relative">
                <div className="lg:sticky lg:top-24 z-30 bg-background-light dark:bg-background-dark/95 backdrop-blur-sm py-4 lg:py-0">
                  <h3 className="text-xs font-bold text-text-secondary uppercase tracking-widest mb-6 hidden lg:block px-2">Secciones del Menú</h3>
                  {/* Mobile Horizontal Scroll Wrapper */}
                  <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible gap-3 pb-4 lg:pb-0 scrollbar-hide snap-x">
                    <a className="snap-start shrink-0 flex items-center justify-between px-4 py-3 rounded-lg bg-surface-dark/50 hover:bg-surface-dark border border-transparent hover:border-primary/30 transition-all group active-nav-link cursor-pointer" onClick={(e) => { e.preventDefault(); document.getElementById('starters')?.scrollIntoView({ behavior: 'smooth' }); }}>
                      <span className="font-medium text-sm lg:text-base group-hover:text-primary transition-colors">Entradas</span>
                      <span className="material-symbols-outlined text-[16px] text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity hidden lg:block">chevron_right</span>
                    </a>
                    <a className="snap-start shrink-0 flex items-center justify-between px-4 py-3 rounded-lg hover:bg-surface-dark border border-transparent hover:border-primary/30 transition-all group cursor-pointer" onClick={(e) => { e.preventDefault(); document.getElementById('mains')?.scrollIntoView({ behavior: 'smooth' }); }}>
                      <span className="font-medium text-sm lg:text-base text-gray-400 group-hover:text-primary transition-colors">Platos Principales</span>
                      <span className="material-symbols-outlined text-[16px] text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity hidden lg:block">chevron_right</span>
                    </a>
                    <a className="snap-start shrink-0 flex items-center justify-between px-4 py-3 rounded-lg hover:bg-surface-dark border border-transparent hover:border-primary/30 transition-all group cursor-pointer" onClick={(e) => { e.preventDefault(); document.getElementById('grill')?.scrollIntoView({ behavior: 'smooth' }); }}>
                      <span className="font-medium text-sm lg:text-base text-gray-400 group-hover:text-primary transition-colors">De la Parrilla</span>
                      <span className="material-symbols-outlined text-[16px] text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity hidden lg:block">chevron_right</span>
                    </a>
                    <a className="snap-start shrink-0 flex items-center justify-between px-4 py-3 rounded-lg hover:bg-surface-dark border border-transparent hover:border-primary/30 transition-all group cursor-pointer" onClick={(e) => { e.preventDefault(); document.getElementById('desserts')?.scrollIntoView({ behavior: 'smooth' }); }}>
                      <span className="font-medium text-sm lg:text-base text-gray-400 group-hover:text-primary transition-colors">Postres</span>
                      <span className="material-symbols-outlined text-[16px] text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity hidden lg:block">chevron_right</span>
                    </a>
                  </div>
                </div>
              </aside>

              {/* Menu Content */}
              <main className="flex-1 flex flex-col gap-20">
                {/* Chef's Choice Highlight */}
                <section className="rounded-xl overflow-hidden relative bg-surface-dark group">
                  <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent z-10 pointer-events-none"></div>
                  <div className="flex flex-col md:flex-row h-full">
                    <div className="relative z-20 flex-1 p-8 md:p-12 flex flex-col justify-center items-start gap-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wide">
                        <span className="material-symbols-outlined text-sm">stars</span> Elección del Chef
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">Pechuga de Pato Ahumada Insignia</h2>
                      <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-md">
                        Sellada a la perfección, servida con reducción de cereza, mezcla de arroz salvaje y vegetales de raíz de temporada. Una obra maestra de textura y sabor.
                      </p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-2xl font-bold text-primary">$45</span>
                        <button className="px-6 py-2 bg-white text-background-dark hover:bg-gray-200 transition-colors rounded-lg text-sm font-bold">
                          Reservar Plato
                        </button>
                      </div>
                    </div>
                    <div className="md:w-1/2 h-64 md:h-auto bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDN8xBVkv6pHVNXxpyI0PxgHOfaVgwWlcUEPiGY0NzjXACqGtCU_smMVFTDoJkW9atRJQAXxOOekqdcf6dnNIO7rIpcyPFHB3UWxLLokBxjpKLNw-6wYiIjUo_xQkFUTNyIfqKH-tO9tc-4aiw2VQrQpW55psE0JwhGbstWP2Kv6-f_i2hl5jyKV0IXab5bcOGzovWbL8IaAREOXRGQph2VIwHTzydz6PmaVK05SMQ3TrLgRHHYaAny8cmGH2UwJ37jPnJ58qbjUA")' }}></div>
                  </div>
                </section>

                {/* Starters Section */}
                <section className="scroll-mt-28" id="starters">
                  <div className="flex items-center justify-between mb-8 border-b border-[#482723] pb-4">
                    <h2 className="text-3xl font-light text-white tracking-wide">Entradas</h2>
                    <span className="text-text-secondary text-sm hidden sm:block">Para Comenzar</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                    {/* Item 1 */}
                    <article className="group flex gap-4 items-start">
                      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg bg-cover bg-center shrink-0 shadow-lg shadow-black/50 group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCwSgtewRUvvMSD59Y0rScOd1YZESMXJEQ8twpbHVylzA1H-QSqVDcz208PcI08ZN0mFZfEL9S3kTSXG7aN384hmhbWPMemefm0aVlGcYu7M6IfB4fnXxDZbRPOplqkzFYW20zAFanbGPcDpoqm5xzqoIKx-WGAv8bUEIsH1lJlYXkc1xjj1t1rupkXf96xvmd1OTDVJzaJkDA8MFopKUocRFvfA5-QCfF0n0yMmuFrYEofRvMf1dqwGaNjxDs7O718k1z_dwl-dQ")' }}></div>
                      <div className="flex flex-col flex-1 gap-1">
                        <div className="flex justify-between items-baseline border-b border-dashed border-[#482723]/50 pb-2 mb-1">
                          <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">Wagyu Beef Tartare</h3>
                          <span className="text-primary font-bold text-lg">$28</span>
                        </div>
                        <p className="text-text-secondary text-sm leading-relaxed">Hand-cut A5 Wagyu, truffle emulsion, capers, toasted brioche.</p>
                        <div className="flex gap-2 mt-2">
                          <span className="text-[10px] uppercase font-bold text-gray-500 border border-gray-700 px-1 rounded">GF</span>
                        </div>
                      </div>
                    </article>
                    {/* Item 2 */}
                    <article className="group flex gap-4 items-start">
                      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg bg-cover bg-center shrink-0 shadow-lg shadow-black/50 group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCNlL3-_rMgnjt4yyEcdKFZEDn6Hd6y-uiyohrqMz6hozGlJAbSpVQgkNHNbsi_REmnU7bjpZ2nxHWesgV_TUK_qA-cDgbsuS3ZXpflvfU9bW-OfNVE9CTwh0GtSR5GRsle-ui72fBgoVw8vLgwhkREGCtFmmsBKiR297G4Zrq9gRk8-ymwCPgQEdkRaIXVG4mscHUPfBugt2rBSORY0a1J1yi1QSZQUtKkHZqfUpMMMixnN-8eyn0sJ8IBdayQ6BL32mv8JiU0QQ")' }}></div>
                      <div className="flex flex-col flex-1 gap-1">
                        <div className="flex justify-between items-baseline border-b border-dashed border-[#482723]/50 pb-2 mb-1">
                          <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">Pan-Seared Scallops</h3>
                          <span className="text-primary font-bold text-lg">$24</span>
                        </div>
                        <p className="text-text-secondary text-sm leading-relaxed">Cauliflower purée, crispy pancetta, lemon butter foam, micro greens.</p>
                        <div className="flex gap-2 mt-2">
                          <span className="text-[10px] uppercase font-bold text-gray-500 border border-gray-700 px-1 rounded">GF</span>
                        </div>
                      </div>
                    </article>
                    {/* Item 3 */}
                    <article className="group flex gap-4 items-start">
                      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg bg-cover bg-center shrink-0 shadow-lg shadow-black/50 group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCa187cVAARwe7yoooPioV9efrV86I4OaSVIg97X4cSeS23hEJ86BDZTtCzopE9Jb2-uoHFCWlGELoO5MQS0Z9XcHNfkNJYZGTK02uk3wyASjKgkcCA2c64WdmlS8BoWtdbzZ9cnXu5ZnVOYBtJEfr0y23mbeyXeMDUb_kLMnQXE3cqbZs_OKUoOcFDDuAysaLEkSJ_YvCEciiS_JxchvY54hXvnFH5gaAL8P1K0TZQOA0OhPAdiYB9hWBGc-glBstHynR35ED4jA")' }}></div>
                      <div className="flex flex-col flex-1 gap-1">
                        <div className="flex justify-between items-baseline border-b border-dashed border-[#482723]/50 pb-2 mb-1">
                          <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">Heirloom Burrata</h3>
                          <span className="text-primary font-bold text-lg">$22</span>
                        </div>
                        <p className="text-text-secondary text-sm leading-relaxed">Fresh burrata, basil pesto, balsamic glaze, pine nuts, grilled sourdough.</p>
                        <div className="flex gap-2 mt-2">
                          <span className="text-[10px] uppercase font-bold text-gray-500 border border-gray-700 px-1 rounded">V</span>
                        </div>
                      </div>
                    </article>
                    {/* Item 4 */}
                    <article className="group flex gap-4 items-start">
                      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg bg-cover bg-center shrink-0 shadow-lg shadow-black/50 group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBGVdwvIHCdojXp_nfi1xeGhUxTBeJI6xLZcTZvaRIBEZVKpaCo0gHA940ZuAUVGjOH8igJfZxhSfB--6US0mH42xe68hxAvCIgoDXOluToyl7PniT6HVo4_rqcXw8klWA772GwAiFRwB4OVvl8iPX3vMLBZ58UsWgDs-kXxUvgA-j2IfAVtciQI_ax2Wnaawnv1FGQ6IOd0oSHMce7QzTZVRKhjbYMHnRlPv-AAkSgT98_crlGvl7VdGxa1SC3cNWm8dCCc3lAkw")' }}></div>
                      <div className="flex flex-col flex-1 gap-1">
                        <div className="flex justify-between items-baseline border-b border-dashed border-[#482723]/50 pb-2 mb-1">
                          <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">Fresh Oysters (Half Doz)</h3>
                          <span className="text-primary font-bold text-lg">$30</span>
                        </div>
                        <p className="text-text-secondary text-sm leading-relaxed">Daily selection, mignonette sauce, tabasco, lemon wedges.</p>
                        <div className="flex gap-2 mt-2">
                          <span className="text-[10px] uppercase font-bold text-gray-500 border border-gray-700 px-1 rounded">GF</span>
                          <span className="text-[10px] uppercase font-bold text-gray-500 border border-gray-700 px-1 rounded">Raw</span>
                        </div>
                      </div>
                    </article>
                  </div>
                </section>

                {/* Mains Section */}
                <section className="scroll-mt-28" id="mains">
                  <div className="flex items-center justify-between mb-8 border-b border-[#482723] pb-4">
                    <h2 className="text-3xl font-light text-white tracking-wide">Platos Principales</h2>
                    <span className="text-text-secondary text-sm hidden sm:block">El Evento Principal</span>
                  </div>
                  <div className="flex flex-col gap-6">
                    {/* Featured Main */}
                    <div className="relative rounded-xl overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 pointer-events-none"></div>
                      <img className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyDOUGWjXIAvTyb3DGQhyM8bwdQDj1Fv3H_MwLNEpzCVN98OVsRHk1YtGUpZbsjUgUKNMFQUUemrOE2M_BFsRoV5TN7GrH8bEU8qj3nrpNDksIy52pFSJu_e63Krws7ww5Q1r3HUi0rXkdppFMbZRsuFt0xtXFzwsyU74PpitRFCz97cDViEu7c7LySpBSftfo4Kh7k0qZLgtWvvWeniEsuBYKk8Cnbk8oPYOEfMRY2yEisoxFC-RM79Fhjjn2zZyytrvzVpfeNw" alt="Lamb rack" />
                      <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                        <div className="flex justify-between items-end">
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-2">Herb-Crusted Rack of Lamb</h3>
                            <p className="text-gray-300 text-sm max-w-lg mb-3">Served with fondant potatoes, seasonal greens, and a red wine jus reduction.</p>
                            <div className="flex gap-2">
                              <span className="text-[10px] uppercase font-bold text-white/80 bg-white/10 px-2 py-1 rounded">GF</span>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <span className="text-3xl font-bold text-primary">$42</span>
                            <button className="bg-primary hover:bg-red-700 text-white p-2 rounded-full transition-colors shadow-lg">
                              <span className="material-symbols-outlined">add</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Standard Mains List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 mt-6">
                      {/* Item */}
                      <article className="group flex gap-4 items-start">
                        <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg bg-cover bg-center shrink-0 shadow-lg shadow-black/50 group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDBKBSueQs3WX2Ci6db3ZdnoAVk8Jo321GWWcmQS32KYUJir7howyEbvFXE-BjConuATxc0Ft8tq8qlvzUhkO-EKoGI5Mp2QX6XFBQ_0f86DouWxt3Rf6aqo7z_EyldHJwWKERSXZuBmcZJASDbT0OyvfvCKDR6JuycS9ukgL38biw9QfFK4Os1IWI8NCLpMOAmUYkD73epY_reYbHsDyqfJsmPWEYpjCPIeXcmL_CfHymk2lxk84EpxlrHwrfOAE3J2b5TlBvsvw")' }}></div>
                        <div className="flex flex-col flex-1 gap-1">
                          <div className="flex justify-between items-baseline border-b border-dashed border-[#482723]/50 pb-2 mb-1">
                            <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">Signature Risotto</h3>
                            <span className="text-primary font-bold text-lg">$34</span>
                          </div>
                          <p className="text-text-secondary text-sm leading-relaxed">Saffron, aged parmesan 24 months, wild mushrooms, gold leaf finish.</p>
                          <div className="flex gap-2 mt-2">
                            <span className="text-[10px] uppercase font-bold text-gray-500 border border-gray-700 px-1 rounded">V</span>
                            <span className="text-[10px] uppercase font-bold text-gray-500 border border-gray-700 px-1 rounded">GF</span>
                          </div>
                        </div>
                      </article>
                      {/* Item */}
                      <article className="group flex gap-4 items-start">
                        <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg bg-cover bg-center shrink-0 shadow-lg shadow-black/50 group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDs0a3EMXQmy2eTBBQT_KTB-oGX7XjmFUP6fgWU4-vMXfliKl_C4gwo52wyaSiNu_ycG03zeuWVmmlRrDu6vi5vUsMAl3Zzb5ZwxnalvRnSJShIJfKLRABs-Ah6TT3iJ0oTUkhZN7c4k4kt1MfUX3sAoTDBE_SP_VXtSU5ejqT2I1T6mrnLuTKpXvKiy1ZUe9WD9K-iL2E32Ft8z-uuTEau3LlIEMZYoeZeOS-0TcSwXRapDQY-kMglInDNmujidNNHb7eZ25sGfA")' }}></div>
                        <div className="flex flex-col flex-1 gap-1">
                          <div className="flex justify-between items-baseline border-b border-dashed border-[#482723]/50 pb-2 mb-1">
                            <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">Atlantic Salmon</h3>
                            <span className="text-primary font-bold text-lg">$36</span>
                          </div>
                          <p className="text-text-secondary text-sm leading-relaxed">Crispy skin, asparagus spears, dill cream sauce, smashed baby potatoes.</p>
                          <div className="flex gap-2 mt-2">
                            <span className="text-[10px] uppercase font-bold text-gray-500 border border-gray-700 px-1 rounded">GF</span>
                          </div>
                        </div>
                      </article>
                    </div>
                  </div>
                </section>

                {/* Grill Section */}
                <section className="scroll-mt-28" id="grill">
                  <div className="flex items-center justify-between mb-8 border-b border-[#482723] pb-4">
                    <h2 className="text-3xl font-light text-white tracking-wide">De la Parrilla</h2>
                    <span className="text-text-secondary text-sm hidden sm:block">Fuego y Humo</span>
                  </div>
                  <div className="bg-surface-dark p-6 rounded-xl border border-[#482723]">
                    <div className="space-y-6">
                      {/* Grill Item */}
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group cursor-pointer">
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">Ribeye Steak (300g)</h3>
                          <p className="text-text-secondary text-sm">Grass-fed, dry-aged for 28 days.</p>
                        </div>
                        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                          <div className="h-[1px] bg-[#482723] flex-1 md:w-32 mx-4 hidden md:block"></div>
                          <span className="text-xl font-bold text-primary">$55</span>
                        </div>
                      </div>
                      {/* Grill Item */}
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group cursor-pointer">
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">Filet Mignon (200g)</h3>
                          <p className="text-text-secondary text-sm">Tenderloin cut, extremely tender, served with peppercorn sauce.</p>
                        </div>
                        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                          <div className="h-[1px] bg-[#482723] flex-1 md:w-32 mx-4 hidden md:block"></div>
                          <span className="text-xl font-bold text-primary">$60</span>
                        </div>
                      </div>
                      {/* Grill Item */}
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group cursor-pointer">
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">Tomahawk for Two (1.2kg)</h3>
                          <p className="text-text-secondary text-sm">Served tableside with choice of 3 sides and 2 sauces.</p>
                        </div>
                        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                          <div className="h-[1px] bg-[#482723] flex-1 md:w-32 mx-4 hidden md:block"></div>
                          <span className="text-xl font-bold text-primary">$140</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-[#482723] flex flex-wrap gap-4">
                      <span className="text-white text-sm font-bold">Incluye elección de salsa:</span>
                      <span className="text-text-secondary text-sm">Bearnaise</span>
                      <span className="text-text-secondary text-sm">•</span>
                      <span className="text-text-secondary text-sm">Peppercorn</span>
                      <span className="text-text-secondary text-sm">•</span>
                      <span className="text-text-secondary text-sm">Red Wine Jus</span>
                      <span className="text-text-secondary text-sm">•</span>
                      <span className="text-text-secondary text-sm">Mushroom</span>
                    </div>
                  </div>
                </section>

                {/* Desserts Section */}
                <section className="scroll-mt-28" id="desserts">
                  <div className="flex items-center justify-between mb-8 border-b border-[#482723] pb-4">
                    <h2 className="text-3xl font-light text-white tracking-wide">Postres</h2>
                    <span className="text-text-secondary text-sm hidden sm:block">Finales Dulces</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Card 1 */}
                    <div className="bg-surface-dark rounded-lg overflow-hidden group hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                      <div className="h-48 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB-_Bf2WYmoplsSyPz7hkZKAxvYAlWKRvW2sWLN8qynNUJORQsI0t0K60CprumI5LJEsbU2ibaMd-xk9JFZUcxXDiYFpeMOCf9rSSxP_OAhiydRV4sHZ3y0NxZGSJMyRPU-ldJdVB-KsGZtkgZ98xX4vNCTo9KL3d_vYQ-ddDE-6diqjN1F_6D1zcd3y4sxbv7-baeK38Bez_eMrDYWydYi7Gr33BH9IlaVaTCmWhwFbkksHUzgvYt2V2gtbO8P3BS_GYXGr1VEPw")' }}></div>
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-lg font-bold text-white">Chocolate Fondant</h3>
                          <span className="text-primary font-bold">$16</span>
                        </div>
                        <p className="text-text-secondary text-sm mb-4">Dark chocolate lava cake, vanilla bean ice cream, berry coulis.</p>
                        <button className="text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1 hover:text-primary transition-colors">
                          Añadir al Pedido <span className="material-symbols-outlined text-sm">add</span>
                        </button>
                      </div>
                    </div>
                    {/* Card 2 */}
                    <div className="bg-surface-dark rounded-lg overflow-hidden group hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                      <div className="h-48 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA1oadcllFjFQEER4rTNGpRveUnIYOKfYqdlQw5DpLYQTQFp4_QMzA5KOdXOPAa3ZQxZ1cv173DkDatDebXG49Qy56OXRPFUMXdRE-6VeaW4m_3MZRq606JKv_rfE2O58-z1WwnWFFzygAiGoz8OinA5_2imliEI4BKbuEZ9oByXTxpRWtqRyNs3ZuNpryWFXj2tdpZxQapXuRwfn6xS0DqlBUPllD7SatkonGK_t5TWRJMuCxuPo8sEQH9Dl8vwk5RIDAeBgbNxQ")' }}></div>
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-lg font-bold text-white">Lemon Meringue Tart</h3>
                          <span className="text-primary font-bold">$14</span>
                        </div>
                        <p className="text-text-secondary text-sm mb-4">Zesty lemon curd, torched meringue, buttery pastry shell.</p>
                        <button className="text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1 hover:text-primary transition-colors">
                          Add to Order <span className="material-symbols-outlined text-sm">add</span>
                        </button>
                      </div>
                    </div>
                    {/* Card 3 */}
                    <div className="bg-surface-dark rounded-lg overflow-hidden group hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                      <div className="h-48 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCZl4IKwo1gG2dc1oAoD5O5jdgGtwGFr_-A6ubQeb78UHpRHm9CRcTC_2eppzEwoOwXP4bXDfHC_kNUYlDLCg3GphkOw4QmdtBbutWjFYDfBvUv5Iw0dNSY89uoOkGU_jCSJDjT_573duOUxzkNr-uQBRHwrFXo6DrrIGsdgx_Vyc_-HmN1cANp49oF1bJqlCPlmfWnfAaoOziWNQp-e-_QfDIG7HQ0-ccVX0GTzH352gdK4IkC6CkpVN1dCJ7lKpAfjguMH391Gw")' }}></div>
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-lg font-bold text-white">Cheese Selection</h3>
                          <span className="text-primary font-bold">$22</span>
                        </div>
                        <p className="text-text-secondary text-sm mb-4">Selection of 3 artisanal cheeses, quince paste, crackers, grapes.</p>
                        <button className="text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1 hover:text-primary transition-colors">
                          Add to Order <span className="material-symbols-outlined text-sm">add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
                <div className="h-12"></div>
              </main>
            </div>

            {/* CTA Footer Section (Added to Menu) */}
            <section className="relative py-24 px-6 overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center opacity-30 blur-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAhcz0Gba6kaicU83AWGJjZ1fxkQRntcV46-4UOd2cLSQ1pn4QBVWmb_x_oXZ7KMmGBpsu5GbEv6D01PIJKOMoYlpOkJI0Gt3y3hakPDP7XtFPxIL0p5eqvyGL0u4qoEDF9fFfJY-K3Na-3leIxghnyKkpcAk1pti5ZmG-uwIGr1WUnoX8a4EdE__t2AwXyc-9Ou4K73y_QdcEDTvmCjpBSDkO3elmbWxLneUwRod9LF5ul-0rMgU8qIw_UVqS8yuhZ6NzX_-WR1Q")' }}>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/90 to-background-dark"></div>
              <div className="relative z-10 max-w-3xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-light text-white mb-6">Experimenta el <span className="text-primary font-bold italic">Sabor</span></h2>
                <p className="text-gray-300 text-lg mb-10 font-light">
                  Cada plato cuenta una historia. Te invitamos a ser parte de la nuestra. Reserva tu mesa para una velada inolvidable.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={() => setReservationOpen(true)} className="bg-primary hover:bg-red-700 text-white font-bold py-4 px-10 rounded-lg shadow-lg shadow-primary/30 transition-all transform hover:-translate-y-1">
                    Reservar Mesa
                  </button>
                  <button onClick={() => navigateTo('menu')} className="bg-transparent border border-white/20 hover:bg-white/10 text-white font-medium py-4 px-10 rounded-lg transition-all backdrop-blur-sm">
                    Ver Menú Completo
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* EXPERIENCE (GALLERY) PAGE */}
        {activePage === 'gallery' && (
          <div className="animate-fade-in-up">
            {/* Hero Section */}
            <div className="relative h-[85vh] w-full overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA3Hgtj7zXFo1sCSePky58lquGrM07mN47_zRkvDx3HSWoq1FuOloyNIUTMs9GlzvzJmMN-zhVCBiSPEzbDCNYpx1m7WO3jPgb0aWFpeiCFmqhs_8r9u6kn7U_j0mArD4Z4rUy3myUZmHMP2JO00Ob-qLCPFrZI4NM3i130M3zer4khctYCZlaCNbXliRa9UuAkB0YVKTWpD573jjUNAjwnl2e9cTNoGO3QOJRJ1Qb2kuBEyUt0hawmxgXWq-eRzyfUoNP8YS9QgA")' }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background-dark"></div>
              </div>
              <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center max-w-4xl mx-auto animate-[fadeInUp_1s_ease-out]">
                <span className="text-primary tracking-[0.2em] text-sm uppercase font-bold mb-4">Prueba lo Extraordinario</span>
                <h1 className="text-white text-5xl md:text-7xl font-display font-light leading-tight tracking-tight mb-6">
                  Una Sinfonía de <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Sabor</span>
                </h1>
                <p className="text-gray-200 text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
                  Donde la pasión se encuentra con el plato. Experimente el arte de la gastronomía en un entorno definido por la elegancia, calidez y una atención inquebrantable al detalle.
                </p>
                <button className="group flex items-center justify-center gap-2 rounded-full h-14 px-8 border border-white/20 bg-white/5 hover:bg-primary hover:border-primary transition-all duration-300 backdrop-blur-sm text-white text-base font-medium">
                  <span className="material-symbols-outlined group-hover:scale-110 transition-transform">play_circle</span>
                  <span>Ver Nuestra Historia</span>
                </button>
              </div>
            </div>

            {/* Our Story Section */}
            <section className="py-24 px-4 md:px-10 bg-background-dark relative">
              <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <span className="h-[1px] w-12 bg-primary"></span>
                    <span className="uppercase tracking-widest text-xs font-bold">Nuestros Orígenes</span>
                  </div>
                  <h2 className="text-white text-4xl md:text-5xl font-bold leading-tight">
                    Nacido del deseo de redefinir la cocina local.
                  </h2>
                  <p className="text-gray-400 text-lg leading-relaxed font-light">
                    Comenzamos como una pequeña visión familiar y crecimos hasta convertirnos en un santuario para los amantes de la comida. Cada plato cuenta una historia de herencia, innovación y un compromiso inquebrantable con la calidad. Nuestra cocina no es solo un lugar de cocción, sino un estudio de arte comestible.
                  </p>
                  <div className="pt-4">
                    <button className="text-white border-b border-primary pb-1 hover:text-primary transition-colors inline-flex items-center gap-2">
                      Leer historia completa
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute -inset-4 bg-primary/20 rounded-xl rotate-3 transition-transform group-hover:rotate-6"></div>
                  <div className="relative rounded-lg overflow-hidden aspect-[4/5] shadow-2xl">
                    <div
                      className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAwEo2FNvq3WWkcltuNy9ZZz7uJEgNXR5fS-vkdDZ2B9iWh6G28_oOYHpKYoXAnQxEJRSOZtW6Y7BWxUWcbqUy0d5zFUIYEspIE8mk4-7IUpcDwdBoVLENp0_bYsBsTmAxLq5cou-iQX8ugYbDcxn3DmPXjD_1sVbn2Fd4VGqgH3F8OKygmhkeGKavb8-BsUbngPfr2xc7U_DN20SFgxkQFfftFeGY9ftrypjqTRWPJjoDpoR5s4WtcxDTQ8MV4DkDiMscZ3tvggQ")' }}
                    ></div>
                  </div>
                </div>
              </div>
            </section>

            {/* Values / Philosophy Grid */}
            <section className="py-20 px-4 md:px-10 bg-[#1a0e0d]">
              <div className="max-w-[1100px] mx-auto">
                <div className="mb-12 text-center">
                  <h2 className="text-white text-3xl font-bold tracking-tight mb-4">Nuestra Filosofía Central</h2>
                  <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Card 1 */}
                  <div className="flex flex-col gap-4 rounded-xl border border-[#482723] bg-background-dark p-8 hover:border-primary/50 transition-colors group">
                    <div className="size-12 rounded-full bg-[#331c19] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined">history_edu</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-white text-xl font-bold">Herencia</h3>
                      <p className="text-[#c99792] text-sm leading-relaxed">
                        Arraigado en recetas tradicionales transmitidas a través de generaciones, honrando el pasado mientras abraza el futuro.
                      </p>
                    </div>
                  </div>
                  {/* Card 2 */}
                  <div className="flex flex-col gap-4 rounded-xl border border-[#482723] bg-background-dark p-8 hover:border-primary/50 transition-colors group">
                    <div className="size-12 rounded-full bg-[#331c19] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined">lightbulb</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-white text-xl font-bold">Innovación</h3>
                      <p className="text-[#c99792] text-sm leading-relaxed">
                        Constantemente empujando los límites del sabor y la técnica utilizando métodos modernos de gastronomía.
                      </p>
                    </div>
                  </div>
                  {/* Card 3 */}
                  <div className="flex flex-col gap-4 rounded-xl border border-[#482723] bg-background-dark p-8 hover:border-primary/50 transition-colors group">
                    <div className="size-12 rounded-full bg-[#331c19] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined">recycling</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-white text-xl font-bold">Sostenibilidad</h3>
                      <p className="text-[#c99792] text-sm leading-relaxed">
                        Obteniendo ingredientes responsablemente de agricultores locales para apoyar a nuestra comunidad y reducir la huella.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Visual Editorial Grid */}
            <section className="py-24 bg-background-dark">
              <div className="max-w-[1280px] mx-auto px-4">
                <h2 className="text-white text-center text-3xl md:text-4xl font-light mb-16">La <span className="font-bold">Experiencia</span></h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
                  {/* Large Item */}
                  <div className="md:col-span-2 relative group rounded-lg overflow-hidden cursor-pointer">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDil0P7_wnxm1ok6ls6XeUaZeI-V20sxnDL0EuMGRCyvRhhhnW_-punrpjiVbza9AvDaoAJOuUizCvki6QjU17lTjjojr4diBfZAgd4XncrYhc1RYlhLSt3exdylQsOmLHf4ZsnGHVscV3qxkqeVB8r7dC9nr7Mh-5yY5HtlKinbIw_bevRZqDP9okNa9kQkm8mIGAmr-Ke85xA4-LCDQjSQaoYXr25etl9zO2v6VYm9q81PRvqEzAGCwkcqaHaBShSueXWR7bq3A")' }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                    <div className="absolute bottom-0 left-0 p-8">
                      <p className="text-primary text-sm font-bold uppercase tracking-wider mb-2">Técnica</p>
                      <h3 className="text-white text-2xl font-bold">Elaborado a Mano</h3>
                    </div>
                  </div>
                  {/* Standard Item */}
                  <div className="relative group rounded-lg overflow-hidden cursor-pointer">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAkYkwYIugB1-HnKUdvPLIKF1oVYJ2VPU8GE8TMnhUnWqhOtBbldmowocAMqUcqnZdc6e4MXuoWsNmChLuf0QQMaoSMuBbDmems382CECms4ES7-lpxWssL1VUGMFtqT0k3Dsv8NqGhfjz91rKGEu0KgYG5cTu3wDbCNC7AGcEKRNhkXz_EcuQxyfFztYpHjJzCxa2R50xItTz-abwVTmspXp1Mw6i_EmkDgSM-Cd8ijdaqcrupwvaEYBcMVp1makrIhQH12R1cxQ")' }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                    <div className="absolute bottom-0 left-0 p-6">
                      <p className="text-primary text-xs font-bold uppercase tracking-wider mb-2">Ingredientes</p>
                      <h3 className="text-white text-xl font-bold">Obtenidos con Cuidado</h3>
                    </div>
                  </div>
                  {/* Standard Item */}
                  <div className="relative group rounded-lg overflow-hidden cursor-pointer">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDpvZkbfuXVHnFbvjNzPNDU1LFxkYh4a-eOtLNcqajRXw6805KZz4QKxSbSa7hl9ho-FhpBUDHJziqrUMgLpiPcbLrTz5iXKa5voA1AVbASuU-1X0lJYdGiBzgZv0btWOUBe5jvLNa8KaER-fD53Lzey3qlzd1XMpYCXG6BTYGHjgG5NY7N9haVjIF7_Va26N6MeQ7MQnYMariLQwviQMa_1Kwzc2oiMcAsZDtyNRvx7QqIEfCDq-fGLbwUXjiBKs5pHqDEsxvm7g")' }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                    <div className="absolute bottom-0 left-0 p-6">
                      <p className="text-primary text-xs font-bold uppercase tracking-wider mb-2">Ambiente</p>
                      <h3 className="text-white text-xl font-bold">Diseñado para el Confort</h3>
                    </div>
                  </div>
                  {/* Large Item */}
                  <div className="md:col-span-2 relative group rounded-lg overflow-hidden cursor-pointer">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB3xLiWpFhJxy3nA-01TtadllKzV0P7ROA45RkNekxX1-YMXbOjJu7D56wEuQTD2Z_RZgPMx93LLAvMYDSaVyqzHeF-l1Rkb9m7JGmr24V2DFb4PQMehxGc14Z0xLoAXpheVbnvPtYX55RqmZMywunD8XU0Iff4EgDRez4nLG-UXmFrN2F33Z2bERl2pTcH2iL90t7u-ndRlH3iR8QnBFvTxtj3gf8jR6HvY0ghacHsWkek21aWK1ghcXE673inepyjIeH80W-ZQw")' }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                    <div className="absolute bottom-0 left-0 p-8">
                      <p className="text-primary text-sm font-bold uppercase tracking-wider mb-2">Final</p>
                      <h3 className="text-white text-2xl font-bold">Una Conclusión Dulce</h3>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Meet the Artisans (Team) */}
            <section className="py-24 bg-[#1a0e0d]">
              <div className="max-w-[1100px] mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                  <div>
                    <span className="text-primary tracking-widest text-xs font-bold uppercase block mb-2">El Talento</span>
                    <h2 className="text-white text-4xl font-bold">Conozca a los Artesanos</h2>
                  </div>
                  <p className="text-gray-400 max-w-md text-sm leading-relaxed text-right md:text-left">
                    Un colectivo de individuos apasionados dedicados a crear momentos inolvidables a través de la comida y el servicio.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Chef 1 */}
                  <div className="group">
                    <div className="overflow-hidden rounded-lg aspect-[3/4] mb-4 relative">
                      <div
                        className="absolute inset-0 bg-cover bg-center filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out transform group-hover:scale-105"
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDbgiTCrFvK8aUipt8tlSh1hbMvQFqEl3V4RTP0NHSEN-tS1CFXHjkt7yyDG3_10gKMccxxWW4Eof26io6Nfz3dObigRk9Ghby6MXuDlohJviVmYW1glR6_V8zojSRU_YW1QfXdG9gmyYVlAyivlbBCoxCjmyYnmWeuqC2TMtGfxR-7e4KRquU1bLqUKCEXEzM8ONsVyq7zcjuLI8zWXeoqdfQq6nDPHonHgLJaJsEsZhD0fTtP7RXAwGAewvK_ewAbHjkHMBoNOQ")' }}
                      ></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                    </div>
                    <h3 className="text-white text-xl font-bold">Antoine R.</h3>
                    <p className="text-primary text-sm font-medium mb-2">Executive Chef</p>
                    <p className="text-gray-500 text-sm line-clamp-2">With over 20 years of experience in Michelin-starred kitchens across Europe.</p>
                  </div>
                  {/* Chef 2 */}
                  <div className="group">
                    <div className="overflow-hidden rounded-lg aspect-[3/4] mb-4 relative">
                      <div
                        className="absolute inset-0 bg-cover bg-center filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out transform group-hover:scale-105"
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAHslx0jhBH-o5j1iDuMmbDzUMpdcmO1c6D0OJ5EMihH03yVqV3xvsWL6iobm4fx_flKjMGWiz9d6rxJx7-EFpmerctshBQa_qwKMTeGOnp-dSVIZ-DsdciUoLvqaZXi8jUJdTbKzKJq2Pi1u3GgIn3SeeOdFUfAhQdTGk1FZm6elJlqeW0wNyQimQUjsCNh-XHfTFMbYqM4rtM49XUpB9Hec0aZqFkO_POeJnXQNBVrsZG89Kyb7HgZpdZ6s2wnt5NjUxWSnAR0Q")' }}
                      ></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                    </div>
                    <h3 className="text-white text-xl font-bold">Sarah J.</h3>
                    <p className="text-primary text-sm font-medium mb-2">Head Pastry Chef</p>
                    <p className="text-gray-500 text-sm line-clamp-2">Bringing sweetness and artistic flair to every dessert she creates.</p>
                  </div>
                  {/* Sommelier */}
                  <div className="group">
                    <div className="overflow-hidden rounded-lg aspect-[3/4] mb-4 relative">
                      <div
                        className="absolute inset-0 bg-cover bg-center filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out transform group-hover:scale-105"
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAamlIjEkQ4Ddso5qD03QQoTjcFB14uOxE86qDc9Yx6ZnFrYaRZ_L5BYheKziUEK4zgTwBDZ_qbeE96ub0hFxfwwI8UuuwzSw_iiYnabFHTWTGwUOXggvlL8MDx3ovejRiYbY0NjnhlWy30dVgLZ6QAYh3walG3g4APCZhfbt9l2ViosAne77cpRclgLOtjiS5CX5KI6JyxkKTRIEHBHYjrsXE01gh9F38tLJ5tyY57POATsA9Pa-7GGSSEAA49UrhMDQy0KL-gwg")' }}
                      ></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                    </div>
                    <h3 className="text-white text-xl font-bold">Marcus L.</h3>
                    <p className="text-primary text-sm font-medium mb-2">Lead Sommelier</p>
                    <p className="text-gray-500 text-sm line-clamp-2">Curating a world-class wine list to perfectly pair with our seasonal menus.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="relative py-32 flex items-center justify-center">
              <div
                className="absolute inset-0 bg-cover bg-center bg-fixed"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBAzPBXWgNWj5DIpYUkTaHNnDZ8gbt30m_I7ecHX63t_qAbYYCJd0S08WldYWIYPAaYfht6OVQwYsIImpE-5fwh9MH0F7j8i5U4cUzQS0HuQzmi0F6QOoFxkIhsIh-_zst7ZnSTmK8dzeIRswfoTHFtPmCg0SbWNUj6AAlNmQp7RgkCaBvGWcUq6hajl9aJ2wglKapk1e0kG5snIg2YiLMd9Jnk4l54qnM5qcGe9oCFGwlzZCm3AVeB4XJQIQqGan4qNovhA3bDRw")' }}
              ></div>
              <div className="absolute inset-0 bg-background-dark/80"></div>
              <div className="relative z-10 text-center px-4 max-w-2xl">
                <h2 className="text-white text-4xl md:text-5xl font-display font-light mb-6">¿Listo para probar la magia?</h2>
                <p className="text-gray-300 mb-10 text-lg">Asegure su mesa para una noche de excelencia culinaria inolvidable.</p>
                <button
                  onClick={() => setReservationOpen(true)}
                  className="bg-primary hover:bg-red-700 text-white font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-primary/30 transform hover:-translate-y-1"
                >
                  Reserva Tu Mesa
                </button>
              </div>
            </section>
          </div>
        )}

        {/* LOCATION PAGE */}
        {activePage === 'location' && (
          <div className="animate-fade-in-up">
            {/* Hero Section: Find Us */}
            <section className="relative w-full py-12 lg:py-20 px-6 lg:px-10">
              <div className="max-w-7xl mx-auto">
                <div className="@container">
                  <div className="flex flex-col-reverse gap-8 lg:flex-row lg:items-center lg:gap-16">
                    {/* Text Content */}
                    <div className="flex flex-1 flex-col justify-center gap-6">
                      <div className="flex flex-col gap-4">
                        <span className="text-primary font-bold tracking-widest uppercase text-sm">Ubicación</span>
                        <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight text-white">
                          Encuéntranos
                        </h1>
                        <p className="text-lg text-text-secondary max-w-md leading-relaxed">
                          Ubicado en el corazón del Distrito Gastronómico, Lumière ofrece un escape hacia la excelencia culinaria.
                        </p>
                        <h2 className="text-xl lg:text-2xl text-white font-medium">
                          123 Avenida Culinaria,<br />Distrito Gastronómico, NY 10013
                        </h2>
                      </div>
                      <div className="flex flex-wrap gap-4 pt-4">
                        <button className="flex items-center justify-center gap-2 rounded-lg bg-primary h-12 px-6 text-white text-base font-bold transition-all hover:bg-red-700 hover:shadow-lg shadow-primary/25 cursor-pointer">
                          <span className="material-symbols-outlined text-[20px]">directions</span>
                          <span>Cómo Llegar</span>
                        </button>
                        <button className="flex items-center justify-center gap-2 rounded-lg border border-[#673832] h-12 px-6 text-white text-base font-bold transition-all hover:bg-[#331c19] cursor-pointer">
                          <span className="material-symbols-outlined text-[20px]">call</span>
                          <span>Llámanos</span>
                        </button>
                      </div>
                    </div>
                    {/* Hero Image */}
                    <div className="w-full flex-1 lg:h-[500px]">
                      <div className="w-full h-[300px] lg:h-full bg-center bg-cover bg-no-repeat rounded-xl shadow-2xl shadow-black/50 overflow-hidden relative group" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCR-lGW5vcsaniKY5k0WxYxNhlnqnLHk1uh6h6SZEyreiVvuUl1xqzsPM0RhPsTQXBqO-eDf6DwasuZd81Hy5HSjisGoQKdwT4XwjlWRYa_J1Kwb7sKsesZ0P8OWaMi12NFiNB_EhbySYrXymKzAm7e5xzcrdolHvCLdwMO86MbFQY8IMQU29-lQFui0IwFdcRhEKxAW8-CqJL3Ox35aWv7ueAnkWHt85HNRt15rVibjOlkCY94z5FhYQAbU0IGnm44fyTwL7Loew")' }}>
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Info Grid: Hours & Contact Cards */}
            <section className="w-full px-6 lg:px-10 pb-20">
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                  {/* Left: Opening Hours */}
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <div className="border-b border-[#482723] pb-4">
                      <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">schedule</span>
                        Horarios de Apertura
                      </h2>
                    </div>
                    <div className="bg-surface-dark rounded-xl p-6 lg:p-8 border border-[#482723]">
                      <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-center py-3 border-b border-[#482723]/50">
                          <p className="text-text-secondary font-medium">Lunes - Jueves</p>
                          <p className="text-white font-bold text-right">5:00 PM - 10:00 PM</p>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-[#482723]/50">
                          <div className="flex items-center gap-2">
                            <p className="text-primary font-bold">Viernes - Sábado</p>
                            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                          </div>
                          <p className="text-white font-bold text-right">5:00 PM - 11:00 PM</p>
                        </div>
                        <div className="flex justify-between items-center py-3">
                          <p className="text-text-secondary font-medium">Domingo</p>
                          <p className="text-white/60 font-medium text-right italic">Cerrado</p>
                        </div>
                      </div>
                      <div className="mt-8 pt-4 border-t border-[#482723]">
                        <p className="text-sm text-text-secondary leading-relaxed">
                          * La cocina cierra 30 minutos antes del horario de cierre. Happy Hour disponible diariamente de 5:00 PM - 7:00 PM en el bar.
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Right: Contact Grid */}
                  <div className="lg:col-span-7 flex flex-col gap-6">
                    <div className="border-b border-[#482723] pb-4">
                      <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">connect_without_contact</span>
                        Contáctanos
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Phone Card */}
                      <a className="group flex flex-col gap-4 rounded-xl border border-[#482723] bg-surface-dark p-6 transition-all hover:border-primary/50 hover:bg-[#3d211e]" href="tel:+15550192834">
                        <div className="h-10 w-10 flex items-center justify-center rounded-full bg-[#221210] group-hover:bg-primary/20 transition-colors">
                          <span className="material-symbols-outlined text-white group-hover:text-primary">call</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white mb-1">Teléfono</h3>
                          <p className="text-text-secondary group-hover:text-white transition-colors">+1 (555) 019-2834</p>
                        </div>
                      </a>
                      {/* Email Card */}
                      <a className="group flex flex-col gap-4 rounded-xl border border-[#482723] bg-surface-dark p-6 transition-all hover:border-primary/50 hover:bg-[#3d211e]" href="mailto:concierge@lumiere.com">
                        <div className="h-10 w-10 flex items-center justify-center rounded-full bg-[#221210] group-hover:bg-primary/20 transition-colors">
                          <span className="material-symbols-outlined text-white group-hover:text-primary">mail</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white mb-1">Correo</h3>
                          <p className="text-text-secondary group-hover:text-white transition-colors">concierge@lumiere.com</p>
                        </div>
                      </a>
                      {/* Social Card */}
                      <a className="group flex flex-col gap-4 rounded-xl border border-[#482723] bg-surface-dark p-6 transition-all hover:border-primary/50 hover:bg-[#3d211e]" href="#">
                        <div className="h-10 w-10 flex items-center justify-center rounded-full bg-[#221210] group-hover:bg-primary/20 transition-colors">
                          <span className="material-symbols-outlined text-white group-hover:text-primary">public</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white mb-1">Redes Sociales</h3>
                          <p className="text-text-secondary group-hover:text-white transition-colors">@lumiere_ny</p>
                        </div>
                      </a>
                      {/* Large Group Card */}
                      <div className="group flex flex-col gap-4 rounded-xl border border-[#482723] bg-surface-dark p-6">
                        <div className="h-10 w-10 flex items-center justify-center rounded-full bg-[#221210]">
                          <span className="material-symbols-outlined text-white">groups</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white mb-1">Eventos</h3>
                          <p className="text-text-secondary text-sm">Para grupos de 8+, por favor contacte a nuestro equipo de eventos directamente.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Map Section */}
            <section className="w-full px-6 lg:px-10 pb-20">
              <div className="max-w-7xl mx-auto flex flex-col gap-6">
                <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-2xl border border-[#482723] relative bg-surface-dark group">
                  {/* Simulated Dark Map */}
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDj8HfEN2sOPF6nBElhEyQUqaeQL4O2TFxbuAMX7skW8MdA-NaFyNTTzJlQwtBoxMq_gKo3rKfMqerFCXbe8tDhzk6DC2JBiYwwsNFqsYi2U3d1adblONacXjtufx6EzvAvB6oICRvpOucEfE7IIx4Nr5CV0_KW16glL8m8rndSN7p2yJ4yXaylr6gir3Bom8D7VDMWuscAxtdwQljCQAT4knimlwLCTfynchtEXjZpWDnypCGM-bbk8jdHgQag82uf7pNwyU5snw")', filter: 'grayscale(100%) brightness(0.4) contrast(1.2)' }}>
                  </div>
                  {/* Map Marker Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="relative flex flex-col items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-5xl drop-shadow-[0_0_15px_rgba(212,37,17,0.8)] animate-bounce">location_on</span>
                      <div className="px-4 py-2 bg-background-dark/90 backdrop-blur-md rounded-md border border-[#482723] shadow-xl">
                        <p className="text-white font-bold text-xs uppercase tracking-widest">Lumière</p>
                      </div>
                    </div>
                  </div>
                  {/* Interactive Hint */}
                  <div className="absolute bottom-4 right-4">
                    <button className="bg-white text-black text-sm font-bold px-4 py-2 rounded shadow-lg hover:bg-gray-100 transition-colors pointer-events-auto">
                      Ver Mapa Más Grande
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* GALERIA PAGE (Formerly Events) */}
        {activePage === 'galeria' && (
          <div className="animate-fade-in-up pb-20">
            {/* Hero Section */}
            <div className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 scale-105 animate-[pulse_10s_ease-in-out_infinite]" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCa2dOuyf8rDIKitjPF9YN9ZmwluSZEmuxG8wJ5YYAQ-MXHtB6UQzjNQlDkMvOnrqeFsNLTeMwPmgOrh8qmOaG7aqO10AgXOuCJ31_FzxxStPVs6lMkuWjow0TAWQHEiE3ohm1-66jPeijJrkSn4zpPMKjtpUDQpn1ZOaxvub7RCvCcgZx1Xx1mxb373uifNaqJYQwDfYYqLC1yqZYFCKVeW4CecJCsVb2wWlmg2aZDJGhs8g6ScFM6-wLCDEPWcg7-fpqTF8hr4Q")' }}>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/50 to-background-dark/30 z-10"></div>
              <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center gap-6 mt-16">
                <span className="inline-block px-3 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-xs font-medium tracking-widest uppercase text-gray-200">
                  Experiencia Visual
                </span>
                <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white leading-tight">
                  Arte <span className="font-bold italic text-primary">Culinario</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-300 font-light max-w-lg leading-relaxed">
                  Prueba con tus ojos antes de cenar. Un viaje inmersivo a través de las mejores creaciones de nuestra cocina.
                </p>
                <div className="mt-8 animate-bounce">
                  <span className="material-symbols-outlined text-white/50 text-4xl">keyboard_arrow_down</span>
                </div>
              </div>
            </div>

            {/* Filter Navigation (Sticky) */}
            <div className="sticky top-[72px] z-40 bg-background-dark/95 backdrop-blur-sm border-b border-white/5 py-4 w-full">
              <div className="max-w-[1440px] mx-auto px-6 overflow-x-auto no-scrollbar">
                <div className="flex gap-3 min-w-max justify-start md:justify-center">
                  <button
                    onClick={() => setActiveFilter('all')}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === 'all'
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-surface-dark text-gray-300 hover:bg-white/10 hover:text-white border border-white/5'
                      }`}
                  >
                    Todos
                  </button>
                  <button
                    onClick={() => setActiveFilter('ambiance')}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === 'ambiance'
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-surface-dark text-gray-300 hover:bg-white/10 hover:text-white border border-white/5'
                      }`}
                  >
                    Ambiente
                  </button>
                  <button
                    onClick={() => setActiveFilter('starters')}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === 'starters'
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-surface-dark text-gray-300 hover:bg-white/10 hover:text-white border border-white/5'
                      }`}
                  >
                    Entradas
                  </button>
                  <button
                    onClick={() => setActiveFilter('mains')}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === 'mains'
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-surface-dark text-gray-300 hover:bg-white/10 hover:text-white border border-white/5'
                      }`}
                  >
                    Platos Principales
                  </button>
                  <button
                    onClick={() => setActiveFilter('desserts')}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === 'desserts'
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-surface-dark text-gray-300 hover:bg-white/10 hover:text-white border border-white/5'
                      }`}
                  >
                    Postres
                  </button>
                  <button
                    onClick={() => setActiveFilter('cocktails')}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === 'cocktails'
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-surface-dark text-gray-300 hover:bg-white/10 hover:text-white border border-white/5'
                      }`}
                  >
                    Cócteles
                  </button>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <main className="flex-grow w-full max-w-[1440px] mx-auto px-6 py-12">
              {/* Masonry Gallery Grid */}
              <div className="max-w-[1440px] mx-auto px-6 py-16">
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                  {/* Definir imágenes con categorías */}
                  {[
                    // Cocktails
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-_wqS6egLqjrOnDSj9mY3UJDbzSEgOiCfZWddlMS5136mB_tWEy3_Okqi8qBEhaX0VxkpN3vuAVCTkbI__rvTm11jeq1119JIdA2jObI3LErEo1iAAVMyP8lwj3qxS_BzzoIzNi_tcr8tV1fGguuxXKYRE35ilJtHk0nCkzJI3GoV7zyxhJ44GC4-QuoeuRDEBehcvvuApTaFgNhn_Jxk5UpYkIqzZwqU2N_W9dzVGmmtefCv56nF2AozzeL9i4V-cK7n7TW1uA', category: 'cocktails', title: 'Smoked Old Fashioned', desc: 'Bourbon ahumado con cáscara de naranja.', aspect: '3/4' },
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-_wqS6egLqjrOnDSj9mY3UJDbzSEgOiCfZWddlMS5136mB_tWEy3_Okqi8qBEhaX0VxkpN3vuAVCTkbI__rvTm11jeq1119JIdA2jObI3LErEo1iAAVMyP8lwj3qxS_BzzoIzNi_tcr8tV1fGguuxXKYRE35ilJtHk0nCkzJI3GoV7zyxhJ44GC4-QuoeuRDEBehcvvuApTaFgNhn_Jxk5UpYkIqzZwqU2N_W9dzVGmmtefCv56nF2AozzeL9i4V-cK7n7TW1uA', category: 'cocktails', title: 'Martini Clásico', desc: 'Gin premium con vermut seco.', aspect: '1/1' },
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-_wqS6egLqjrOnDSj9mY3UJDbzSEgOiCfZWddlMS5136mB_tWEy3_Okqi8qBEhaX0VxkpN3vuAVCTkbI__rvTm11jeq1119JIdA2jObI3LErEo1iAAVMyP8lwj3qxS_BzzoIzNi_tcr8tV1fGguuxXKYRE35ilJtHk0nCkzJI3GoV7zyxhJ44GC4-QuoeuRDEBehcvvuApTaFgNhn_Jxk5UpYkIqzZwqU2N_W9dzVGmmtefCv56nF2AozzeL9i4V-cK7n7TW1uA', category: 'cocktails', title: 'Mojito de Autor', desc: 'Ron blanco, menta fresca y lima.', aspect: '4/3' },

                    // Ambiance
                    { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop', category: 'ambiance', title: 'Ambiente Elegante', desc: 'Interior con iluminación cálida.', aspect: '4/3' },
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDil0P7_wnxm1ok6ls6XeUaZeI-V20sxnDL0EuMGRCyvRhhhnW_-punrpjiVbza9AvDaoAJOuUizCvki6QjU17lTjjojr4diBfZAgd4XncrYhc1RYlhLSt3exdylQsOmLHf4ZsnGHVscV3qxkqeVB8r7dC9nr7Mh-5yY5HtlKinbIw_bevRZqDP9okNa9kQkm8mIGAmr-Ke85xA4-LCDQjSQaoYXr25etl9zO2v6VYm9q81PRvqEzAGCwkcqaHaBShSueXWR7bq3A', category: 'ambiance', title: 'Chef en Acción', desc: 'Preparación de platos con precisión.', aspect: '4/3' },
                    { url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1000&auto=format&fit=crop', category: 'ambiance', title: 'Salón Principal', desc: 'Vista panorámica del restaurante.', aspect: '3/4' },

                    // Starters
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwSgtewRUvvMSD59Y0rScOd1YZESMXJEQ8twpbHVylzA1H-QSqVDcz208PcI08ZN0mFZfEL9S3kTSXG7aN384hmhbWPMemefm0aVlGcYu7M6IfB4fnXxDZbRPOplqkzFYW20zAFanbGPcDpoqm5xzqoIKx-WGAv8bUEIsH1lJlYXkc1xjj1t1rupkXf96xvmd1OTDVJzaJkDA8MFopKUocRFvfA5-QCfF0n0yMmuFrYEofRvMf1dqwGaNjxDs7O718k1z_dwl-dQ', category: 'starters', title: 'Wagyu Beef Tartare', desc: 'Wagyu A5, emulsión de trufa.', aspect: '1/1' },
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNlL3-_rMgnjt4yyEcdKFZEDn6Hd6y-uiyohrqMz6hozGlJAbSpVQgkNHNbsi_REmnU7bjpZ2nxHWesgV_TUK_qA-cDgbsuS3ZXpflvfU9bW-OfNVE9CTwh0GtSR5GRsle-ui72fBgoVw8vLgwhkREGCtFmmsBKiR297G4Zrq9gRk8-ymwCPgQEdkRaIXVG4mscHUPfBugt2rBSORY0a1J1yi1QSZQUtKkHZqfUpMMMixnN-8eyn0sJ8IBdayQ6BL32mv8JiU0QQ', category: 'starters', title: 'Vieiras Selladas', desc: 'Puré de coliflor, pancetta crujiente.', aspect: '1/1' },
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwSgtewRUvvMSD59Y0rScOd1YZESMXJEQ8twpbHVylzA1H-QSqVDcz208PcI08ZN0mFZfEL9S3kTSXG7aN384hmhbWPMemefm0aVlGcYu7M6IfB4fnXxDZbRPOplqkzFYW20zAFanbGPcDpoqm5xzqoIKx-WGAv8bUEIsH1lJlYXkc1xjj1t1rupkXf96xvmd1OTDVJzaJkDA8MFopKUocRFvfA5-QCfF0n0yMmuFrYEofRvMf1dqwGaNjxDs7O718k1z_dwl-dQ', category: 'starters', title: 'Burrata Artesanal', desc: 'Tomates heirloom, albahaca fresca.', aspect: '3/4' },

                    // Mains
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyDOUGWjXIAvTyb3DGQhyM8bwdQDj1Fv3H_MwLNEpzCVN98OVsRHk1YtGUpZbsjUgUKNMFQUUemrOE2M_BFsRoV5TN7GrH8bEU8qj3nrpNDksIy52pFSJu_e63Krws7ww5Q1r3HUi0rXkdppFMbZRsuFt0xtXFzwsyU74PpitRFCz97cDViEu7c7LySpBSftfo4Kh7k0qZLgtWvvWeniEsuBYKk8Cnbk8oPYOEfMRY2yEisoxFC-RM79Fhjjn2zZyytrvzVpfeNw', category: 'mains', title: 'Rack de Cordero', desc: 'Costra de hierbas, jus de vino tinto.', aspect: '4/3' },
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBKBSueQs3WX2Ci6db3ZdnoAVk8Jo321GWWcmQS32KYUJir7howyEbvFXE-BjConuATxc0Ft8tq8qlvzUhkO-EKoGI5Mp2QX6XFBQ_0f86DouWxt3Rf6aqo7z_EyldHJwWKERSXZuBmcZJASDbT0OyvfvCKDR6JuycS9ukgL38biw9QfFK4Os1IWI8NCLpMOAmUYkD73epY_reYbHsDyqfJsmPWEYpjCPIeXcmL_CfHymk2lxk84EpxlrHwrfOAE3J2b5TlBvsvw', category: 'mains', title: 'Risotto Signature', desc: 'Azafrán, parmesano, hongos salvajes.', aspect: '4/3' },
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyDOUGWjXIAvTyb3DGQhyM8bwdQDj1Fv3H_MwLNEpzCVN98OVsRHk1YtGUpZbsjUgUKNMFQUUemrOE2M_BFsRoV5TN7GrH8bEU8qj3nrpNDksIy52pFSJu_e63Krws7ww5Q1r3HUi0rXkdppFMbZRsuFt0xtXFzwsyU74PpitRFCz97cDViEu7c7LySpBSftfo4Kh7k0qZLgtWvvWeniEsuBYKk8Cnbk8oPYOEfMRY2yEisoxFC-RM79Fhjjn2zZyytrvzVpfeNw', category: 'mains', title: 'Salmón Atlántico', desc: 'Piel crujiente, espárragos, salsa de eneldo.', aspect: '3/4' },

                    // Desserts
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-_Bf2WYmoplsSyPz7hkZKAxvYAlWKRvW2sWLN8qynNUJORQsI0t0K60CprumI5LJEsbU2ibaMd-xk9JFZUcxXDiYFpeMOCf9rSSxP_OAhiydRV4sHZ3y0NxZGSJMyRPU-ldJdVB-KsGZtkgZ98xX4vNCTo9KL3d_vYQ-ddDE-6diqjN1F_6D1zcd3y4sxbv7-baeK38Bez_eMrDYWydYi7Gr33BH9IlaVaTCmWhwFbkksHUzgvYt2V2gtbO8P3BS_GYXGr1VEPw', category: 'desserts', title: 'Fondant de Chocolate', desc: 'Lava cake con helado de vainilla.', aspect: '3/4' },
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1oadcllFjFQEER4rTNGpRveUnIYOKfYqdlQw5DpLYQTQFp4_QMzA5KOdXOPAa3ZQxZ1cv173DkDatDebXG49Qy56OXRPFUMXdRE-6VeaW4m_3MZRq606JKv_rfE2O58-z1WwnWFFzygAiGoz8OinA5_2imliEI4BKbuEZ9oByXTxpRWtqRyNs3ZuNpryWFXj2tdpZxQapXuRwfn6xS0DqlBUPllD7SatkonGK_t5TWRJMuCxuPo8sEQH9Dl8vwk5RIDAeBgbNxQ', category: 'desserts', title: 'Tarta de Limón', desc: 'Merengue tostado, cuajada de limón.', aspect: '3/4' },
                    { url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-_Bf2WYmoplsSyPz7hkZKAxvYAlWKRvW2sWLN8qynNUJORQsI0t0K60CprumI5LJEsbU2ibaMd-xk9JFZUcxXDiYFpeMOCf9rSSxP_OAhiydRV4sHZ3y0NxZGSJMyRPU-ldJdVB-KsGZtkgZ98xX4vNCTo9KL3d_vYQ-ddDE-6diqjN1F_6D1zcd3y4sxbv7-baeK38Bez_eMrDYWydYi7Gr33BH9IlaVaTCmWhwFbkksHUzgvYt2V2gtbO8P3BS_GYXGr1VEPw', category: 'desserts', title: 'Tiramisú Clásico', desc: 'Mascarpone, café, cacao.', aspect: '1/1' },
                  ].filter(item => activeFilter === 'all' || item.category === activeFilter).map((item, index) => (
                    <div
                      key={`${item.category}-${index}`}
                      className="group relative break-inside-avoid overflow-hidden rounded-xl bg-surface-dark cursor-pointer transform transition-all duration-500 ease-out hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20 opacity-0 animate-fade-in-up"
                      style={{
                        animationDelay: `${index * 0.05}s`,
                        animationFillMode: 'forwards'
                      }}
                      onClick={() => openLightbox(item.url)}
                    >
                      <div className={`aspect-[${item.aspect}] w-full overflow-hidden`}>
                        <img
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:filter group-hover:brightness-75"
                          src={item.url}
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <span className="text-primary text-xs font-bold tracking-wider uppercase mb-1">{item.category}</span>
                        <h3 className="text-white text-xl font-bold mb-1">{item.title}</h3>
                        <p className="text-gray-300 text-sm line-clamp-2">{item.desc}</p>
                      </div>
                      <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                        <span className="material-symbols-outlined text-white text-xl">open_in_full</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* "Chef's Highlights" Carousel Section */}
              <div className="mt-24 mb-12">
                <div className="flex items-center justify-between mb-8 px-2">
                  <div>
                    <h2 className="text-3xl font-light text-white mb-2">Destacados del <span className="text-primary font-bold">Chef</span></h2>
                    <p className="text-gray-400 text-sm">Especialidades de temporada disponibles por tiempo limitado.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const container = document.getElementById('chef-highlights-scroll');
                        if (container) container.scrollBy({ left: -400, behavior: 'smooth' });
                      }}
                      className="size-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors text-white"
                      aria-label="Anterior"
                    >
                      <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <button
                      onClick={() => {
                        const container = document.getElementById('chef-highlights-scroll');
                        if (container) container.scrollBy({ left: 400, behavior: 'smooth' });
                      }}
                      className="size-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors text-white"
                      aria-label="Siguiente"
                    >
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                  </div>
                </div>

                {/* Scrollable Container */}
                <div
                  id="chef-highlights-scroll"
                  className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  {/* Card 1 */}
                  <div className="group relative flex-shrink-0 w-[350px] overflow-hidden rounded-xl bg-surface-dark cursor-pointer snap-start">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        loading="lazy"
                        alt="Ensalada gourmet de temporada"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHazC--Bd-JrP15ZEAZaYge_AZbidMHc4cPCF5Enni99klODwbqJ7UpUjXIIYHJUFGQxSV7yVcNtBFM0HTpCbFJ9JTKr8Y8DJKwuiz02zqK8rOhndVN_MqnWMvoVHwlgVKy_sIHWulwXVVb1qC_ikoQw43xvlo78O6n50_3H7kL4CB3f5jhhLyXEAmkeSgp-eMNYyOsz2co5E-2vcTEClFEymNfgb0TAVP2SWpjMAY0fXOM8AhEVx92FjmSj6exON8noimmPfDMQ"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                      <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-black/90 to-transparent">
                        <h3 className="text-xl font-bold text-white">Ensalada de Cosecha de Verano</h3>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-primary font-medium">$24</span>
                          <span className="text-xs text-gray-300 uppercase tracking-widest">Temporada</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="group relative flex-shrink-0 w-[350px] overflow-hidden rounded-xl bg-surface-dark cursor-pointer snap-start">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        loading="lazy"
                        alt="Pollo asado con hierbas"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRsJ8OQ_zWfCLV6142FIH34dI7ixuZf7TA-X_M7VZyVtNgIsYWyQbClRnfARERE2nNox0nC3Ln91Vi8lymMKyPc8zAC0BigeT8EjlNHDhMXoPfg_Kn6bWbNnvDqJPX4ZDdFyRQR7KUjkvXz6nZhn8nma1XSC-aFGc2CZRKnX3MvuspmKGI5FW_FwCCFYHIRdn4EKZ2wNQfrrUkygdPgv0Kidvey929HvC3AUVecLG2KMagD-clb6f2lXY1Ke6cXiKNn0bMODwZrg"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                      <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-black/90 to-transparent">
                        <h3 className="text-xl font-bold text-white">Poussin Asado con Hierbas</h3>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-primary font-medium">$38</span>
                          <span className="text-xs text-gray-300 uppercase tracking-widest">Signature</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="group relative flex-shrink-0 w-[350px] overflow-hidden rounded-xl bg-surface-dark cursor-pointer snap-start">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        loading="lazy"
                        alt="Cóctel artesanal con guarnición"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJK6jH6TzFKv4ajLCrGBVwauuOFgpi6ofEy1kJv0hYHHWET-35EGkPbHYXiGbT4kaqF0vPxlO_wIyGtU-zt5fFQZD9ihM9v9W1dXGgkV3Qk2_T7FqVp0ZCk-Q3I5LoOMFZFV2pEr-oiU3SK3ID2fzcdO_XmBxrDBsNkPI4i7hMpyi1sF1LsT_6AXFrzrv6UUPsz4eS6l3-8KFqDDsIn0xXGe68u4J7XsWou3rCyZ2eNNIeZI3_pweXejKQlhPpt4mJDZkQzcT-eA"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                      <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-black/90 to-transparent">
                        <h3 className="text-xl font-bold text-white">El Alquimista</h3>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-primary font-medium">$18</span>
                          <span className="text-xs text-gray-300 uppercase tracking-widest">Cóctel</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 4 - NUEVO */}
                  <div className="group relative flex-shrink-0 w-[350px] overflow-hidden rounded-xl bg-surface-dark cursor-pointer snap-start">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        loading="lazy"
                        alt="Filete de res premium"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyDOUGWjXIAvTyb3DGQhyM8bwdQDj1Fv3H_MwLNEpzCVN98OVsRHk1YtGUpZbsjUgUKNMFQUUemrOE2M_BFsRoV5TN7GrH8bEU8qj3nrpNDksIy52pFSJu_e63Krws7ww5Q1r3HUi0rXkdppFMbZRsuFt0xtXFzwsyU74PpitRFCz97cDViEu7c7LySpBSftfo4Kh7k0qZLgtWvvWeniEsuBYKk8Cnbk8oPYOEfMRY2yEisoxFC-RM79Fhjjn2zZyytrvzVpfeNw"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                      <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-black/90 to-transparent">
                        <h3 className="text-xl font-bold text-white">Filete Wagyu Premium</h3>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-primary font-medium">$65</span>
                          <span className="text-xs text-gray-300 uppercase tracking-widest">Exclusivo</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 5 - NUEVO */}
                  <div className="group relative flex-shrink-0 w-[350px] overflow-hidden rounded-xl bg-surface-dark cursor-pointer snap-start">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        loading="lazy"
                        alt="Postre de chocolate decadente"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-_Bf2WYmoplsSyPz7hkZKAxvYAlWKRvW2sWLN8qynNUJORQsI0t0K60CprumI5LJEsbU2ibaMd-xk9JFZUcxXDiYFpeMOCf9rSSxP_OAhiydRV4sHZ3y0NxZGSJMyRPU-ldJdVB-KsGZtkgZ98xX4vNCTo9KL3d_vYQ-ddDE-6diqjN1F_6D1zcd3y4sxbv7-baeK38Bez_eMrDYWydYi7Gr33BH9IlaVaTCmWhwFbkksHUzgvYt2V2gtbO8P3BS_GYXGr1VEPw"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                      <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-black/90 to-transparent">
                        <h3 className="text-xl font-bold text-white">Volcán de Chocolate</h3>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-primary font-medium">$16</span>
                          <span className="text-xs text-gray-300 uppercase tracking-widest">Postre</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </main>

            {/* CTA Footer Section */}
            <section className="relative py-24 px-6 overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center opacity-30 blur-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAhcz0Gba6kaicU83AWGJjZ1fxkQRntcV46-4UOd2cLSQ1pn4QBVWmb_x_oXZ7KMjGBpsu5GbEv6D01PIJKOMoYlpOkJI0Gt3y3hakPDP7XtFPxIL0p5eqvyGL0u4qoEDF9fFfJY-K3Na-3leIxghnyKkpcAk1pti5ZmG-uwIGr1WUnoX8a4EdE__t2AwXyc-9Ou4K73y_QdcEDTvmCjpBSDkO3elmbWxLneUwRod9LF5ul-0rMgU8qIw_UVqS8yuhZ6NzX_-WR1Q")' }}>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/90 to-background-dark"></div>
              <div className="relative z-10 max-w-3xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-light text-white mb-6">Experimenta el <span className="text-primary font-bold italic">Sabor</span></h2>
                <p className="text-gray-300 text-lg mb-10 font-light">
                  Cada plato cuenta una historia. Te invitamos a ser parte de la nuestra. Reserva tu mesa para una velada inolvidable.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={() => setReservationOpen(true)} className="bg-primary hover:bg-red-700 text-white font-bold py-4 px-10 rounded-lg shadow-lg shadow-primary/30 transition-all transform hover:-translate-y-1">
                    Reservar Mesa
                  </button>
                  <button onClick={() => navigateTo('menu')} className="bg-transparent border border-white/20 hover:bg-white/10 text-white font-medium py-4 px-10 rounded-lg transition-all backdrop-blur-sm">
                    Ver Menú Completo
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Footer */}
        <footer className="bg-background-dark pt-16 pb-8 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 md:px-10 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
              <div className="flex flex-col gap-4 max-w-sm">
                <div className="flex items-center gap-2 text-white">
                  <span className="material-symbols-outlined text-3xl text-primary">restaurant_menu</span>
                  <span className="text-xl font-bold tracking-tight">Restaurant Premium</span>
                </div>
                <p className="text-gray-500 text-sm">
                  Elevando la cena a un arte. Únase a nosotros para una experiencia inolvidable donde la tradición se encuentra con la innovación.
                </p>
              </div>
              <div className="flex gap-12 flex-wrap">
                <div className="flex flex-col gap-4">
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider">Explorar</h4>
                  <button onClick={() => navigateTo('menu')} className="text-gray-400 hover:text-primary transition-colors text-sm text-left">Menú</button>
                  <button onClick={() => setReservationOpen(true)} className="text-gray-400 hover:text-primary transition-colors text-sm text-left">Reservaciones</button>
                  <button onClick={() => setReservationOpen(true)} className="text-gray-400 hover:text-primary transition-colors text-sm text-left">Cena Privada</button>
                  <button className="text-gray-400 hover:text-primary transition-colors text-sm text-left">Tarjetas de Regalo</button>
                </div>
                <div className="flex flex-col gap-4">
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider">Redes Sociales</h4>
                  <a className="text-gray-400 hover:text-primary transition-colors text-sm" href="#">Instagram</a>
                  <a className="text-gray-400 hover:text-primary transition-colors text-sm" href="#">Facebook</a>
                  <a className="text-gray-400 hover:text-primary transition-colors text-sm" href="#">Twitter</a>
                </div>
              </div>
            </div>
            <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-600 text-xs">© 2023 Restaurant Premium. Todos los derechos reservados.</p>
              <div className="flex gap-6">
                <a className="text-gray-600 hover:text-white text-xs transition-colors" href="#">Política de Privacidad</a>
                <a className="text-gray-600 hover:text-white text-xs transition-colors" href="#">Términos de Servicio</a>
              </div>
            </div>
          </div>
        </footer>

      </div >


      {/* Persistent Floating WhatsApp Button */}
      <a
        href="https://wa.me/15551234567" // Replace with actual number
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[100] flex items-center justify-center size-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-2xl transition-all hover:scale-110 animate-bounce-slow"
        aria-label="Chat on WhatsApp"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp Logo"
          className="w-8 h-8"
        />
      </a>

      {/* Reservation Modal */}
      <ReservationModal isOpen={reservationOpen} onClose={() => setReservationOpen(false)} />

      {/* Lightbox Modal */}
      {
        lightboxOpen && (
          <div
            className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/95 backdrop-blur-lg animate-fade-in"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors p-3 hover:bg-white/10 rounded-full z-10"
              aria-label="Cerrar"
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>

            {/* Image Container */}
            <div
              className="relative max-w-7xl max-h-[90vh] animate-scale-in"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImage}
                alt="Vista ampliada"
                className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              />

              {/* Download/Zoom hint */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">info</span>
                <span>Presiona ESC para cerrar</span>
              </div>
            </div>
          </div>
        )
      }

    </div >
  );
};

export default App;
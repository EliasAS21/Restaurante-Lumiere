import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: '',
    specialRequests: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // Configuración de EmailJS
      // IMPORTANTE: Reemplaza estos valores con tus credenciales de EmailJS
      // Regístrate en https://www.emailjs.com/ para obtenerlos
      const serviceId = 'TU_SERVICE_ID'; // Ej: 'service_abc123'
      const templateId = 'TU_TEMPLATE_ID'; // Ej: 'template_xyz789'
      const publicKey = 'TU_PUBLIC_KEY'; // Ej: 'user_abc123xyz'

      // Preparar los datos para el email
      const templateParams = {
        to_name: 'Restaurante Lumière',
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        date: formData.date,
        time: formData.time,
        guests: formData.guests,
        occasion: formData.occasion || 'No especificada',
        special_requests: formData.specialRequests || 'Ninguna',
        reply_to: formData.email,
      };

      // Enviar email con EmailJS
      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setIsSubmitted(true);
      setTimeout(() => {
        onClose();
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          date: '',
          time: '',
          guests: '2',
          occasion: '',
          specialRequests: '',
        });
      }, 3000);
    } catch (err) {
      console.error('Error al enviar reserva:', err);
      setError('Hubo un error al enviar tu reserva. Por favor, intenta de nuevo o llámanos directamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-[#221311] rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#482723]">
        <div className="sticky top-0 bg-[#221311] border-b border-[#482723] px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-white">Reservar Mesa</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-6">
          {isSubmitted ? (
            <div className="text-center py-12 animate-fade-in-up">
              <div className="size-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <span className="material-symbols-outlined text-primary text-5xl">check_circle</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">¡Reserva Confirmada!</h3>
              <p className="text-gray-400">Te enviaremos un correo de confirmación pronto.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 animate-shake">
                  <p className="text-red-400 text-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">error</span>
                    {error}
                  </p>
                </div>
              )}

              {/* Name */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#2a1715] border border-[#482723] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="Juan Pérez"
                />
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#2a1715] border border-[#482723] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="juan@ejemplo.com"
                  />
                </div>
                <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#2a1715] border border-[#482723] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-2">
                    Fecha *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 bg-[#2a1715] border border-[#482723] rounded-lg text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                  <label htmlFor="time" className="block text-sm font-medium text-gray-300 mb-2">
                    Hora *
                  </label>
                  <select
                    id="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#2a1715] border border-[#482723] rounded-lg text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    <option value="">Seleccionar hora</option>
                    <option value="17:00">5:00 PM</option>
                    <option value="17:30">5:30 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="18:30">6:30 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="20:30">8:30 PM</option>
                    <option value="21:00">9:00 PM</option>
                    <option value="21:30">9:30 PM</option>
                    <option value="22:00">10:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Guests & Occasion */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                  <label htmlFor="guests" className="block text-sm font-medium text-gray-300 mb-2">
                    Número de Personas *
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    required
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#2a1715] border border-[#482723] rounded-lg text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'persona' : 'personas'}
                      </option>
                    ))}
                    <option value="9+">9+ personas</option>
                  </select>
                </div>
                <div className="animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
                  <label htmlFor="occasion" className="block text-sm font-medium text-gray-300 mb-2">
                    Ocasión (Opcional)
                  </label>
                  <select
                    id="occasion"
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#2a1715] border border-[#482723] rounded-lg text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    <option value="">Seleccionar</option>
                    <option value="birthday">Cumpleaños</option>
                    <option value="anniversary">Aniversario</option>
                    <option value="business">Cena de Negocios</option>
                    <option value="date">Cita Romántica</option>
                    <option value="celebration">Celebración</option>
                    <option value="other">Otro</option>
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                <label htmlFor="specialRequests" className="block text-sm font-medium text-gray-300 mb-2">
                  Solicitudes Especiales (Opcional)
                </label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  rows={3}
                  value={formData.specialRequests}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#2a1715] border border-[#482723] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  placeholder="Alergias, preferencias de mesa, etc."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-all transform hover:-translate-y-1 shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none animate-fade-in-up flex items-center justify-center gap-2"
                style={{ animationDelay: '0.9s' }}
              >
                {isSubmitting ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    Enviando...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined">check</span>
                    Confirmar Reserva
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservationModal;
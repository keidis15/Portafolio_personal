import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import "../assets/css/Contact.css";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_hwwmxeq",
        "template_6kay5gv",
        form.current,
        "cRFH5ahjYExlOpLNx"
      )
      .then(
        () => {
          alert("¡Mensaje enviado con éxito! 🚀");
          e.target.reset(); // Limpia el formulario
        },
        (error) => {
          // Esto imprimirá el error real en la consola (F12)
          console.log("DETALLES DEL ERROR:", error.text);
          alert("Error: " + error.text);
        }
      );
  };

  return (
    <section className="contact-section py-5">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold title-contact">Deseas Contactarme</h2>
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <form ref={form} onSubmit={sendEmail} className="contact-form p-4">
              <div className="mb-3">
                {/* El atributo 'name' debe ser igual al de tu plantilla de EmailJS */}
                <input
                  type="text"
                  name="from_name"
                  className="form-control custom-input"
                  placeholder="Tu Nombre"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="email"
                  name="reply_to"
                  className="form-control custom-input"
                  placeholder="Tu Email"
                  required
                />
              </div>
              <div className="mb-3">
                <textarea
                  name="message"
                  className="form-control custom-input"
                  rows="4"
                  placeholder="¿En qué puedo ayudarte?"
                  required
                ></textarea>
              </div>
              <div className="text-center">
                <button type="submit" className="btn-send w-100">
                  Hablemos
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

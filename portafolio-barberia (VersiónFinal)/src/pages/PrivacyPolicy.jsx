import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="privacy-page">
      <div className="privacy-container">
        <a href="/chrisramos/" className="back-home">
          <ArrowLeft size={20} />
          Volver al inicio
        </a>
        
        <h1>Política de Privacidad</h1>
        
        <div className="privacy-content">
          <section>
            <h2>Responsable del tratamiento</h2>
            <p>
              Chris Ramos<br />
              Email: christianmejiasr5@gmail.com<br />
              Teléfono: +34 681 199 405
            </p>
          </section>

          <section>
            <h2>Finalidad del tratamiento</h2>
            <p>
              Los datos personales proporcionados a través de este formulario serán tratados 
              exclusivamente para responder a su consulta y contacto profesional. No utilizaremos 
              sus datos para otros fines ni los compartiremos con terceros.
            </p>
          </section>

          <section>
            <h2>Legitimación</h2>
            <p>
              El tratamiento de sus datos se basa en su consentimiento expreso, que otorga al 
              marcar la casilla correspondiente antes de enviar el formulario.
            </p>
          </section>

          <section>
            <h2>Destinatarios</h2>
            <p>
              No compartiremos sus datos personales con terceros, salvo obligación legal.
            </p>
          </section>

          <section>
            <h2>Conservación de datos</h2>
            <p>
              Los datos se conservarán durante el tiempo necesario para gestionar su solicitud. 
              Una vez resuelta su consulta, los datos serán eliminados en un plazo máximo de 
              12 meses, salvo que nos solicite su eliminación antes.
            </p>
          </section>

          <section>
            <h2>Derechos</h2>
            <p>
              Puede ejercer sus derechos de acceso, rectificación, supresión, portabilidad y 
              oposición contactando en christianmejiasr5@gmail.com. También tiene derecho a 
              presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD).
            </p>
          </section>

          <section>
            <h2>Seguridad</h2>
            <p>
              Implementamos medidas técnicas y organizativas adecuadas para proteger sus datos 
              personales contra accesos no autorizados, pérdidas o alteraciones.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

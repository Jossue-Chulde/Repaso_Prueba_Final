import sendMail from "../config/nodemailer.js";

const sendMailToRegister = (userMail, token) => {
  return sendMail(
    userMail,
    "🚀 Bienvenido a la TIENDA - PRUEBA - Confirma tu cuenta",
    `
      <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
        
        <div style="text-align: center; padding-bottom: 20px;">
          <h1 style="color: #2563eb; margin-bottom: 5px;">¡Bienvenido a TechStore! 💻</h1>
          <p style="font-size: 16px; color: #555;">
            Gracias por registrarte. Estás a un paso de disfrutar de nuestros productos y ofertas exclusivas.
          </p>
        </div>

        <div style="background: #f8fafc; padding: 25px; border-radius: 8px; text-align: center;">
          <h2 style="margin-top: 0;">Confirma tu cuenta</h2>

          <p>
            Haz clic en el siguiente botón para verificar tu correo electrónico y activar tu cuenta.
          </p>

          <a
            href="${process.env.URL_BACKEND}confirmar/${token}"
            style="
              display: inline-block;
              margin-top: 15px;
              padding: 12px 24px;
              background-color: #2563eb;
              color: #ffffff;
              text-decoration: none;
              border-radius: 6px;
              font-weight: bold;
            "
          >
            Confirmar cuenta
          </a>

          <p style="margin-top: 20px; font-size: 14px; color: #666;">
            Si no creaste esta cuenta, puedes ignorar este correo.
          </p>
        </div>

        <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;" />

        <footer style="text-align: center; font-size: 14px; color: #777;">
          <p><strong>TechStore</strong></p>
          <p>Tu tienda de tecnología de confianza.</p>
          <p>© ${new Date().getFullYear()} TechStore. Todos los derechos reservados.</p>
        </footer>

      </div>
    `
  );
};

export {
  sendMailToRegister
};
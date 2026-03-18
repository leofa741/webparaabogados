import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, ciudad, telefono, especialidad } = body;

    // Configura el transporter con tus variables de entorno
    const transporter = nodemailer.createTransport({
      service: process.env.MAILER_SERVICE, // 'gmail'
      auth: {
        user: process.env.MAILER_EMAIL,
        pass: process.env.MAILER_SECRET_KEY,
      },
    });

    // Contenido del email
    const mailOptions = {
      from: process.env.MAILER_EMAIL,
      to: process.env.MAILER_EMAIL, // O cambia a otro email si quieres recibir en otro lado
      subject: `🔹 Nueva Consulta Diseño Web : ${nombre}`,
      html: `
        <div style="font-family: 'Playfair Display', serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #0f172a; color: #e2e8f0; border-radius: 12px; border: 1px solid #334155;">
          
          <!-- Header -->
          <div style="text-align: center; padding-bottom: 20px; border-bottom: 2px solid #d97706;">
            <h1 style="color: #fbbf24; margin: 0; font-size: 24px;">⚖️ Nueva Solicitud Diseño Web</h1>
            <p style="color: #94a3b8; margin: 5px 0 0 0; font-size: 14px;">${new Date().toLocaleString('es-AR')}</p>
          </div>

          <!-- Datos del cliente -->
          <div style="padding: 20px 0;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; color: #94a3b8; font-size: 14px; width: 140px;"><strong>👤 Estudio/Abogado:</strong></td>
                <td style="padding: 12px 0; color: #f1f5f9; font-size: 16px;">${nombre}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #94a3b8; font-size: 14px;"><strong>📍 Ciudad:</strong></td>
                <td style="padding: 12px 0; color: #f1f5f9; font-size: 16px;">${ciudad}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #94a3b8; font-size: 14px;"><strong>📱 Teléfono:</strong></td>
                <td style="padding: 12px 0; color: #f1f5f9; font-size: 16px;">
                  <a href="https://wa.me/${telefono.replace(/\D/g, '')}" style="color: #fbbf24; text-decoration: none;">${telefono}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #94a3b8; font-size: 14px;"><strong>⚖️ Especialidad:</strong></td>
                <td style="padding: 12px 0; color: #f1f5f9; font-size: 16px;">${especialidad}</td>
              </tr>
            </table>
          </div>

          <!-- Footer -->
          <div style="padding-top: 20px; border-top: 1px solid #334155; text-align: center;">
            <p style="color: #64748b; font-size: 12px; margin: 0;">
              Enviado desde Web para Abogados Black Label<br/>
              <a href="https://wa.me/5491141461312" style="color: #fbbf24; text-decoration: none;">Contactar por WhatsApp</a>
            </p>
          </div>
        </div>
      `,
      text: `
NUEVA SOLICITUD BLACK LABEL
==========================
👤 Estudio/Abogado: ${nombre}
📍 Ciudad: ${ciudad}
📱 Teléfono: ${telefono}
⚖️ Especialidad: ${especialidad}
🕐 Fecha: ${new Date().toLocaleString('es-AR')}

💬 Contactar por WhatsApp: https://wa.me/5491141461312
      `,
    };

    // Envía el email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { success: true, message: 'Email enviado correctamente' },
      { status: 200 }
    );

  } catch (error) {
    console.error('❌ Error enviando email:', error);
    return NextResponse.json(
      { success: false, message: 'Error al enviar el email' },
      { status: 500 }
    );
  }
}
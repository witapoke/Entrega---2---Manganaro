import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export const sendResetEmail = async (email, link) => {
  await transporter.sendMail({
    from: 'Tu E-commerce <noreply@ecommerce.com>',
    to: email,
    subject: 'Restablecer contraseña',
    html: `
      <h1>Restablece tu contraseña</h1>
      <p>Haz clic en el siguiente botón para cambiar tu contraseña. Este enlace expira en 1 hora.</p>
      <a href="${link}" style="background: blue; color: white; padding: 10px; text-decoration: none;">Restablecer Contraseña</a>
    `,
  })
}


import { useState } from 'react'
import emailjs from '@emailjs/browser'
import './App.css'

function App() {
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [asunto, setAsunto] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [estado, setEstado] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviarFormulario(e) {
    e.preventDefault()
    setEnviando(true)
    setEstado('')

    const datos = {
      user_name: nombre,
      user_email: correo,
      subject: asunto,
      message: mensaje,
}

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        datos,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )

      setEstado('¡Mensaje enviado correctamente!')
      setNombre('')
      setCorreo('')
      setAsunto('')
      setMensaje('')
    } catch (error) {
      console.error('Error al enviar:', error)
  console.error('Código:', error.status)
  console.error('Detalle:', error.text)
  setEstado('No se pudo enviar el mensaje. Revisá la configuración.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="pagina">
      <header className="encabezado">
        <h1>UPATECO</h1>
        <p>
          Universidad Provincial de Administración,
          Tecnología y Oficios
        </p>
      </header>

      <main className="contenido">
        <section className="presentacion">
          <h2>Contactanos</h2>
          <p>
            Completá el formulario para comunicarte
            con nuestra universidad.
          </p>
        </section>

        <div className="contenedor-contacto">
          <form className="formulario" onSubmit={enviarFormulario}>
            <h2>Formulario de contacto</h2>

            <label>Nombre y apellido</label>
            <input
              type="text"
              placeholder="Ingresá tu nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />

            <label>Correo electrónico</label>
            <input
              type="email"
              placeholder="ejemplo@correo.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />

            <label>Asunto</label>
            <input
              type="text"
              placeholder="Motivo del contacto"
              value={asunto}
              onChange={(e) => setAsunto(e.target.value)}
              required
            />

            <label>Mensaje</label>
            <textarea
              placeholder="Escribí tu mensaje"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              required
            />

            <button type="submit" disabled={enviando}>
              {enviando ? 'Enviando...' : 'Enviar mensaje'}
            </button>

            {estado && <p role="status">{estado}</p>}
          </form>

          <section className="mapa">
            <h2>Ubicación de UPATECO</h2>

            <iframe
              title="Mapa de UPATECO"
              src="https://www.google.com/maps?q=UPATECO+Salta+Argentina&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            ></iframe>
          </section>
        </div>
      </main>

      <footer className="pie">
        <p>© 2026 UPATECO - Universidad Provincial</p>
      </footer>
    </div>
  )
}

export default App

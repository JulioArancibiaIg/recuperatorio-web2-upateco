
import './App.css'

function App() {
  return (
    <main className="pagina">
      <header className="encabezado">
        <p className="etiqueta">UNIVERSIDAD PROVINCIAL</p>
        <h1>UPATECO</h1>
        <p>Universidad Provincial de Administración, Tecnología y Oficios</p>
      </header>

      <section className="contenido">
        <h2>Nuestra ubicación</h2>
        <p>Encontrá la Universidad UPATECO en el mapa.</p>

        <div className="mapa">
          <iframe
            title="Ubicación de la Universidad UPATECO"
            src="https://www.google.com/maps?q=UPATECO+Salta+Argentina&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      <footer>© 2026 UPATECO - Sitio de ubicación institucional</footer>
    </main>
  )
}

export default App

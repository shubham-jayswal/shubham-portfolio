const repos = [
  ['BOM-Optimizer', 'Bereinigung und Kostenaggregation mehrstufiger Stücklisten', 'https://github.com/shubham-jayswal/bom-optimizer'],
  ['Ephemeriden-Rechner', 'Astronomische Koordinatenberechnung in Python', 'https://github.com/shubham-jayswal/vedic-astro-calculator'],
  ['3D-Fahrzeug-Viewer', 'Three.js/WebGL-Prototyp', 'https://github.com/shubham-jayswal/mclaren_3d'],
  ['PDF-Metadaten-Bereinigung', 'Entfernt Metadaten aus PDF-Dateien', 'https://github.com/shubham-jayswal/job-pdf-metadata-scrubber']
]

export default function ProjectArchive() {
  return (
    <section className="layout archive-compact" id="archiv">
      <h3 className="further-title">Weitere Repositories</h3>
      <ul className="archive-list">
        {repos.map(([name, desc, url]) => (
          <li key={name}>
            <a href={url} target="_blank" rel="noopener noreferrer">{name}</a>
            <span> – {desc}</span>
          </li>
        ))}
      </ul>
      <p className="evidence-note">
        Weitere Repositories stehen auf <a href="https://github.com/shubham-jayswal" target="_blank" rel="noreferrer">github.com/shubham-jayswal</a>. Sie sind nicht einzeln aufbereitet.
      </p>
    </section>
  )
}

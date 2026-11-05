import {
  ArrowUpRight,
  Code2,
  Mail,
  MapPin,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Terminal
} from 'lucide-react'
import ProjectArchive from './ProjectArchive'
import portraitWebp from './assets/shubham-jayswal.webp'
import portraitWebp320 from './assets/shubham-jayswal-320.webp'
import portraitJpg from './assets/shubham-jayswal.jpg'
import figImu from './assets/fig_imu.png'
import figPid from './assets/fig_pid.png'
import figCart from './assets/fig_cartpole.png'
import figAqua from './assets/fig_aquarevier.png'
import figQ from './assets/fig_qlearning.png'
import figCad from './assets/fig_cad.png'
import figBayes from './assets/fig_bayes.png'
import figJssp from './assets/fig_jssp.png'
import PidDemo from './PidDemo'
import './App.css'

const caseStudies = [
  {
    title: 'IMU-Sensorfusion: Kalman, Komplementär, Tiefpass',
    images: [[figImu, 'Liniendiagramm: wahrer Winkel, verrauschter Beschleunigungswinkel und drei gefilterte Schätzungen über 12 Sekunden']],
    problem: 'Ein Beschleunigungssensor liefert den Neigungswinkel verrauscht, ein Gyroskop driftet. Welcher Filter schätzt den Winkel am besten?',
    method: 'Drei Filter aus dem Repo auf demselben synthetischen Signal (Rauschen σ = 4°, Gyro-Bias 1,5 °/s). Kalman-Q und Tiefpass-α wurden über ein kleines Raster eingestellt, der Komplementärfilter nutzt zusätzlich das Gyro-Signal.',
    result: 'RMSE gegen den wahren Winkel: Rohsignal 4,06°, Kalman 1,83°, Tiefpass 1,86°, Komplementär 0,68°. Gilt für dieses simulierte Signal, nicht für reale Sensordaten.',
    tests: '18 pytest-Tests, am 05.11.2026 im frischen Klon bestanden',
    url: 'https://github.com/shubham-jayswal/mecha-imu-filter',
    stack: ['Python', 'NumPy', 'Matplotlib', 'pytest']
  },
  {
    title: 'PID-Regelung einer Strecke mit Totzeit',
    demo: true,
    images: [[figPid, 'Sprungantworten einer Strecke erster Ordnung mit Totzeit 0,2, 0,5 und 0,8 Sekunden unter PID-Regelung']],
    problem: 'Totzeit macht Regelkreise schwingungsanfällig. Wie verhalten sich Überschwingen und Ausregelzeit, wenn die Totzeit wächst?',
    method: 'Strecke erster Ordnung mit Totzeit (K = 1, τ = 1 s), PID-Regler mit Anti-Windup, Parameter je Totzeit mit dem Ziegler-Nichols-Verfahren aus dem Repo bestimmt.',
    result: 'Überschwingen 56 %, 39 % und 28 % bei 0,2 s, 0,5 s und 0,8 s Totzeit; Ausregelzeit (2-%-Band) 1,9 s, 3,0 s und 4,6 s. Die Ziegler-Nichols-Einstellung schwingt hier deutlich über, eine Feinabstimmung wurde nicht vorgenommen.',
    tests: '42 pytest-Tests, am 05.11.2026 im frischen Klon bestanden',
    url: 'https://github.com/shubham-jayswal/pid-controller-simulator',
    stack: ['Python', 'Regelungstechnik', 'Simulation', 'pytest']
  },
  {
    title: 'CartPole mit Windstörung',
    images: [[figCart, 'Diagramm der mittleren Episodenlänge über der Windstärke für eine Zufallspolicy und eine einfache Regel'], [figQ, 'Lernkurve von tabellarischem Q-Learning auf WindCartPole bei Windstärke 0 und 5']],
    problem: 'Die Standard-CartPole-Umgebung kennt keine äußeren Störungen. Wie stark verschlechtert Wind eine einfache Balancierregel?',
    method: 'Gymnasium-Umgebung WindCartPole-v0 mit zufälliger Windkraft auf den Wagen. Verglichen werden eine Zufallspolicy und eine handgeschriebene Regel auf Winkel und Winkelgeschwindigkeit, je 30 Episoden und Windstärke.',
    result: 'Die Regel erreicht ohne Wind die maximalen 500 Schritte und im Mittel 432 Schritte bei Windstärke 10; die Zufallspolicy liegt bei etwa 20 bis 23 Schritten. Zusätzlich lernt ein tabellarisches Q-Learning (3.000 Episoden, ein Seed) auf der Umgebung: Die Lernkurve steigt, bleibt aber instabil. Die greedy Policy am Ende erreicht bei Wind 0 im Mittel 500 Schritte (30 Episoden), bei Wind 5 etwa 300. Das Q-Learning-Skript liegt in diesem Portfolio-Repo (figures/), nicht im CartPole-Repo.',
    tests: '33 pytest-Tests, am 05.11.2026 im frischen Klon bestanden',
    url: 'https://github.com/shubham-jayswal/rl-cartpole-custom',
    stack: ['Python', 'Gymnasium', 'pytest']
  },
  {
    title: 'CAD-to-Quote: Vorkalkulation aus DXF',
    images: [[figCad, 'Zeichnung eines Rechteckblechs 120 mal 60 mm mit drei Bohrungen, bemaßt']],
    problem: 'Angebote für Laserzuschnitt und Frästeile werden von Hand aus Zeichnungen kalkuliert. Geometriekennwerte lassen sich aus der CAD-Datei auslesen.',
    method: 'Python-Analyzer liest DXF-Dateien (ezdxf), bestimmt Schnittlänge, Bohrungen, Maße und Gewicht und leitet daraus eine Kostenschätzung ab. Gezeigt ist ein selbst erzeugtes Beispielblech 120 × 60 × 3 mm Alu 6061.',
    result: 'Der Analyzer liefert 510,8 mm Schnittlänge und 3 Bohrungen; von Hand nachgerechnet: 2·(120+60) + 3·π·16 = 510,8 mm. Die Kostenschätzung (5,31 € je Stück bei 10 Stück) nutzt Beispiel-Stundensätze und ist nicht an echten Aufträgen geprüft; eine Genauigkeit wird nicht behauptet. Projekt in Arbeit, Repository nicht öffentlich.',
    tests: null,
    url: null,
    stack: ['Python', 'ezdxf', 'Fertigung']
  },
  {
    title: 'AquaRevier: Gewässerdaten in einer Leaflet-Karte',
    images: [[figAqua, 'Balkendiagramm der Objektarten: 3.746 Grundwassermessstellen, 101 Einleiter, 60 Kläranlagen, 46 Pegel']],
    problem: 'Daten zu Messstellen, Einleitern, Kläranlagen und Pegeln liegen verteilt im Landesportal ELWAS-WEB vor und sind schwer zusammen zu betrachten.',
    method: 'Als studentische Hilfskraft am ISA der RWTH: Daten aus ELWAS-WEB erfasst und geprüft, Darstellung in einer Leaflet-Karte. Gezeigt werden nur Anzahlen, keine internen Daten und keine Kartenausschnitte.',
    result: 'Rund 4.000 Objekte in der Karte: 3.746 Grundwassermessstellen, 101 Einleiter, 60 Kläranlagen, 46 Pegel. Angaben aus eigener Projektdokumentation, ohne öffentliches Repository.',
    tests: null,
    url: null,
    stack: ['JavaScript', 'Leaflet', 'GeoJSON']
  },
  {
    title: 'Bachelorarbeit: Restlebensdauer mit Bayes’scher Inferenz',
    images: [[figBayes, 'Links: synthetische Verschleißmessung mit Prognosegeraden, rechts: Verteilung der Restlebensdauer']],
    problem: 'Gleitlager unter Mischreibung verschleißen unregelmäßig. Wann ist eine Verschleißgrenze erreicht, und wie sicher ist diese Aussage?',
    method: 'Die Bachelorarbeit (RWTH, Note 2,0) verknüpft Prüfstandsmessungen über Bayes’sche Inferenz mit einem Verschleißmodell; die Prognose ist eine Verteilung statt eines Einzelwerts. Messdaten und Ergebnisse der Arbeit sind nicht öffentlich. Die Abbildung zeigt das Prinzip mit einem einfachen linearen Modell und synthetischen Daten, nicht die Daten oder das Modell der Arbeit.',
    result: 'Illustration: Aus 12 synthetischen Messpunkten ergibt sich ein Median von 99 h Restlebensdauer mit 90-%-Intervall 89 bis 112 h (wahre Rate des Datengenerators: 0,35 µm/h, Grenze 50 µm).',
    tests: null,
    url: null,
    stack: ['Python', 'Bayes-Inferenz', 'Tribologie']
  },
  {
    title: 'Job-Shop-Scheduling: Problem und Benchmark',
    images: [[figJssp, 'Gantt-Diagramm der Beispielinstanz FT06 mit sechs Aufträgen auf sechs Maschinen']],
    problem: 'Beim Job-Shop-Problem müssen Aufträge mit fester Maschinenreihenfolge so eingeplant werden, dass die Gesamtdauer (Makespan) klein bleibt. Es gibt viele Lösungsverfahren; unklar ist, wann welches taugt.',
    method: 'Im Masterprojekt wird ein Benchmark mit 4.608 protokollierten Läufen auf Kaggle ausgewertet. Die Auswertung ist nicht abgeschlossen, deshalb zeigt die Seite kein Verfahrensergebnis. Die Abbildung ist eine Illustration: klassische Instanz FT06 (Fisher/Thompson), mit CP-SAT gelöst.',
    result: 'FT06: Makespan 55, von CP-SAT als optimal bewiesen; das entspricht dem bekannten Optimum der Instanz. Das ist ein Funktionstest des Aufbaus, kein Ergebnis des Benchmarks.',
    tests: null,
    url: null,
    stack: ['Python', 'OR-Tools CP-SAT', 'Scheduling']
  }
]

const profilePillars = [
  {
    icon: GraduationCap,
    title: 'Studium',
    detail: 'B.Sc. Maschinenbau an der RWTH Aachen (2026 abgeschlossen); Masterstudium Produktionstechnik (M.Sc., seit Oktober 2026).'
  },
  {
    icon: Briefcase,
    title: 'Institut und Industrie',
    detail: 'Studentische Hilfskraft am ISA der RWTH Aachen; zuvor an den Instituten MSE und WZL; Praktika bei TRUMPF (India) und SLTL.'
  },
  {
    icon: Terminal,
    title: 'Python und Tests',
    detail: 'Ingenieurmodelle als Python-Code, mit pytest-Tests und Auswertung in Matplotlib.'
  }
]

export default function App() {
  return (
    <div className="site">
      <header className="topbar">
        <div className="layout topbar-inner">
          <a className="brand" href="#start" aria-label="Startseite Shubham Jayswal">
            <span className="brand-mark">SJ</span>
            <span>Shubham Jayswal</span>
          </a>
          <nav className="nav" aria-label="Hauptnavigation">
            <a href="#projekte">Fallstudien</a>
            <a href="#archiv">Weitere Repos</a>
            <a href="#profil">Werdegang</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
          <div className="topbar-cta">
            <a className="btn-contact-nav" href="#kontakt">
              <Mail size={15} aria-hidden="true" />
              <span>Kontakt</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="start">
          <div className="layout hero-grid">
            <div className="hero-text-col">
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                INGENIEURWESEN · SOFTWARE · DATENANALYSE
              </p>
              <h1>
                Technische Systeme verstehen.<br />
                <em>Simulieren, messen, nachrechnen.</em>
              </h1>
              <p className="lead">
                Ich bin Shubham Jayswal, B.Sc. Maschinenbau und Masterstudent der Produktionstechnik an der RWTH Aachen.
                Unten stehen sieben Arbeiten mit Problem, Methode und Ergebnis: Signalfilter, Regelung mit Live-Demo, Reinforcement Learning, CAD-Kalkulation, Gewässerdaten, Bachelorarbeit und Job-Shop-Scheduling.
              </p>

              <div className="hero-actions">
                <a className="action action-primary" href="#projekte">
                  Fallstudien ansehen <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a
                  className="action action-secondary"
                  href="https://github.com/shubham-jayswal"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub @shubham-jayswal <ExternalLink size={16} aria-hidden="true" />
                </a>
                <a className="action action-outline" href="#kontakt">
                  <Mail size={16} aria-hidden="true" /> Kontakt aufnehmen
                </a>
              </div>

              <div className="hero-meta-bar">
                <span className="location">
                  <MapPin size={15} aria-hidden="true" /> Aachen, NRW · Deutsch & Englisch
                </span>
              </div>
            </div>

            {/* HERO PROFILE PHOTO CARD */}
            <aside className="hero-portrait-card" aria-label="Porträt Shubham Jayswal">
              <div className="portrait-image-wrapper">
                <picture>
                  <source srcSet={portraitWebp320} media="(max-width: 480px)" type="image/webp" />
                  <source srcSet={portraitWebp} type="image/webp" />
                  <img
                    src={portraitJpg}
                    alt="Bewerbungsfoto von Shubham Jayswal (Maschinenbau B.Sc., RWTH Aachen)"
                    className="portrait-photo"
                    width="280"
                    height="350"
                    loading="eager"
                  />
                </picture>
                <div className="portrait-badge">
                  <span className="portrait-badge-dot" />
                  RWTH Aachen · M.Sc. Produktionstechnik
                </div>
              </div>
              <div className="portrait-info">
                <strong>Shubham Jayswal</strong>
                <span>B.Sc. Maschinenbau · SHK am ISA (RWTH)</span>
              </div>
            </aside>
          </div>
        </section>

        {/* FALLSTUDIEN */}
        <section className="projects layout" id="projekte">
          <div className="section-head">
            <div>
              <p className="eyebrow">AUSGEWÄHLTE ARBEITEN</p>
              <h2>Fallstudien</h2>
            </div>
            <p>
              Abbildungen und Zahlen stammen aus Läufen vom 05.11.2026; Skripte und Rohwerte liegen im Portfolio-Repo unter figures/. Wo eine Abbildung nur das Prinzip zeigt, steht es dabei.
            </p>
          </div>

          <div className="case-list">
            {caseStudies.map(c => (
              <article className="case" key={c.title}>
                <div className="case-figures">
                  {c.images.map(([src, alt]) => (
                    <figure className="case-figure" key={alt}>
                      <img src={src} alt={alt} loading="lazy" />
                    </figure>
                  ))}
                  {c.demo && <PidDemo />}
                </div>
                <div className="case-body">
                  <h3>{c.title}</h3>
                  <dl>
                    <dt>Problem</dt><dd>{c.problem}</dd>
                    <dt>Methode</dt><dd>{c.method}</dd>
                    <dt>Ergebnis</dt><dd>{c.result}</dd>
                  </dl>
                  <div className="chips">
                    {c.stack.map(t => <span key={t}>{t}</span>)}
                  </div>
                  <div className="case-footer">
                    {c.tests && <span className="case-tests">{c.tests}</span>}
                    {c.url && (
                      <a className="project-link" href={c.url} target="_blank" rel="noopener noreferrer">
                        Quellcode auf GitHub <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <ProjectArchive />

        {/* PROFILE / WERDEGANG SECTION */}
        <section className="profile" id="profil">
          <div className="layout">
            <p className="eyebrow">WERDEGANG & KOMPETENZEN</p>
            <h2>Studium, Institute, Industrie</h2>
            <div className="highlight-grid">
              {profilePillars.map((item, i) => {
                const IconComponent = item.icon
                return (
                  <div className="highlight" key={item.title}>
                    <div className="highlight-icon-box">
                      <IconComponent size={20} aria-hidden="true" />
                      <span className="highlight-num">0{i + 1}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                )
              })}
            </div>
            <div className="tech-box">
              <p className="techline">
                <strong>Werkzeuge:</strong> Python (NumPy, Matplotlib, pytest, Gymnasium) · MATLAB · JavaScript / Leaflet · Git
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section layout" id="kontakt">
          <div className="contact-card">
            <div className="contact-header">
              <p className="eyebrow">KONTAKT</p>
              <h2>Lassen Sie uns ins Gespräch kommen</h2>
              <p className="contact-subline">
                Ich freue mich über den fachlichen Austausch zu Ingenieur- und Softwareprojekten,
                Masterarbeitsthemen oder passenden Einstiegsmöglichkeiten.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-item">
                <span className="contact-item-label">Vollständiger Name</span>
                <strong>Shubham Jayswal</strong>
                <span className="contact-item-sub">B.Sc. Maschinenbau · M.Sc. Produktionstechnik</span>
              </div>

              <div className="contact-item">
                <span className="contact-item-label">Standort</span>
                <strong>Aachen, Nordrhein-Westfalen</strong>
                <span className="contact-item-sub">RWTH Aachen Campus</span>
              </div>

              <div className="contact-item">
                <span className="contact-item-label">E-Mail (Direktkontakt)</span>
                <a
                  href="mailto:jayswalshubham13@gmail.com"
                  className="contact-link contact-email-link"
                >
                  <Mail size={16} aria-hidden="true" />
                  jayswalshubham13@gmail.com
                </a>
                <span className="contact-item-sub">Klicken zum Verfassen</span>
              </div>

              <div className="contact-item">
                <span className="contact-item-label">GitHub-Profil</span>
                <a
                  href="https://github.com/shubham-jayswal"
                  className="contact-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Code2 size={16} aria-hidden="true" />
                  github.com/shubham-jayswal
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <span className="contact-item-sub">Öffentliche Repositories</span>
              </div>
            </div>

            <div className="contact-cta-row">
              <a
                href="mailto:jayswalshubham13@gmail.com?subject=Anfrage%20via%20Portfolio%20Shubham%20Jayswal"
                className="action action-primary action-large"
              >
                <Mail size={18} aria-hidden="true" /> E-Mail schreiben
              </a>
              <a
                href="https://github.com/shubham-jayswal/shubham-portfolio"
                className="action action-secondary"
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={17} aria-hidden="true" /> Quellcode dieses Portfolios
              </a>
            </div>

            <p className="privacy-notice">
              Private Telefonnummern, Geburtsdaten und Wohnanschriften sind hier nicht veröffentlicht. Zeugnisse und Kontaktdaten gebe ich auf Anfrage weiter.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="layout footer-inner">
          <div className="footer-left">
            <span>© 2026 Shubham Jayswal · Aachen, Deutschland</span>
            <span className="footer-bullet">•</span>
            <span>Entwickelt mit React & Vite</span>
          </div>
          <div className="footer-right">
            <span>Stand: November 2026</span>
            <span className="footer-bullet">•</span>
            <a href="https://github.com/shubham-jayswal" target="_blank" rel="noreferrer">
              github.com/shubham-jayswal
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

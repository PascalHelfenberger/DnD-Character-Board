// Reihenfolge zählt: erst Sprache und Regeldaten (legen window.I18N, DND, RULES, SHEETPDF, NAMES an), dann die Oberfläche.
import './legacy/i18n.js'
import './legacy/en.js'
import './legacy/data.js'
import './legacy/more.js'
import './legacy/rules.js'
import './legacy/pdf.js'
import './legacy/names.js'
import './index.css'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { start, snapshot } from './store.js'

const hot = window.claude && window.claude.hot
if (hot && hot.snapshot) hot.snapshot(snapshot)
const boot = data => { start(data); createRoot(document.getElementById('root')).render(<App />) }
if (hot && hot.ready) hot.ready(boot); else boot((hot && hot.data) || {})

import { instagram, whatsapp } from '../content/site.js';

export default function Rodape() {
  return (
    <footer className="rodape">
      <p>© {new Date().getFullYear()} Ana Luiza Videomaker</p>
      <ul>
        <li><a href={whatsapp} target="_blank" rel="noopener">WhatsApp</a></li>
        <li><a href={instagram} target="_blank" rel="noopener">Instagram</a></li>
      </ul>
    </footer>
  );
}

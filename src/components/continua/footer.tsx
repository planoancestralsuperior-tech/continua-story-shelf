import { Link } from '@tanstack/react-router';
import brand from '../../assets/brand-header-original.png.asset.json';
export function Footer() {
 return <footer className="site-footer"><Link to="/" aria-label="CONTINUA. — Voltar ao início"><img src={brand.url} width={157} height={37} alt="CONTINUA."/></Link><p>Uma história nunca termina em uma só pessoa.</p><span>Prévia demonstrativa · Histórias e números ilustrativos.</span></footer>;
}

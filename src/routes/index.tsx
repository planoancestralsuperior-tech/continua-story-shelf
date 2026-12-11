import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Pencil, UsersRound } from 'lucide-react';
import brand from '../assets/brand-main-original.png.asset.json';
import left from '../assets/library-left-original.webp.asset.json';
import right from '../assets/library-right-original.webp.asset.json';
import { stories } from '../lib/stories';
import { StoryCard } from '../components/continua/story-card';

export const Route = createFileRoute('/')({
 head: () => ({ meta: [{ title: 'CONTINUA. — Histórias escritas por pessoas reais' }, { name: 'description', content: 'Leia, continue e faça parte de histórias escritas em comunidade. Uma história nunca termina em uma só pessoa.' }, { property: 'og:title', content: 'CONTINUA. — Histórias escritas por pessoas reais' }, { property: 'og:description', content: 'Uma comunidade de escrita onde cada pessoa pode começar um novo capítulo.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: Index,
});
function Index() {
 const [shelfStart, setShelfStart] = useState(0);
 const shelfStories = [...stories.slice(shelfStart), ...stories.slice(0, shelfStart)];
 return <main>
   <section className="literary-hero">
     <div className="library-scene" aria-hidden="true"><img className="library-left" src={left.url} width={398} height={365} fetchPriority="high" alt=""/><img className="library-right" src={right.url} width={385} height={365} alt=""/><div className="scene-shade"/></div>
     <div className="hero-content">
       <img className="hero-brand" src={brand.url} width={367} height={138} alt="CONTINUA."/>
       <h1>Histórias escritas por pessoas reais,<br/><span>como você.</span></h1>
       <p>Escolha uma história, leia o último trecho e continue escrevendo.<br className="desktop-break"/> Juntos, transformamos ideias em livros de verdade.</p>
       <div className="hero-actions"><Link to="/explorar" className="primary-button"><Pencil size={21}/>Continuar uma história</Link><Link to="/comunidade" className="outline-button"><UsersRound size={24}/>Entrar na comunidade</Link></div>
     </div>
   </section>
   <section className="stories-section" aria-labelledby="stories-title">
     <div className="section-heading"><h2 id="stories-title"><BookOpen/>Histórias em andamento</h2><Link to="/explorar">Ver todas <ArrowRight size={15}/></Link></div>
     <div className="shelf-wrap">
       <button className="shelf-arrow arrow-left" aria-label="Histórias anteriores" onClick={() => setShelfStart(previous => (previous + stories.length - 1) % stories.length)}><ChevronLeft size={23}/></button>
       <div className="story-shelf">{shelfStories.map(story => <StoryCard key={story.slug} story={story}/>)}</div>
       <button className="shelf-arrow arrow-right" aria-label="Próximas histórias" onClick={() => setShelfStart(previous => (previous + 1) % stories.length)}><ChevronRight size={23}/></button>
     </div>
     <p className="demo-note">Uma pequena amostra de grandes possibilidades. Histórias e números de demonstração.</p>
   </section>
   <section className="home-invitation"><span className="eyebrow">CADA VOZ ESCREVE UM NOVO CAMINHO</span><h2>Uma história nunca termina<br/>em uma só pessoa.</h2><p>Um encontro entre a sua imaginação e a de quem veio antes.<br/>A próxima página pode ter um pouco de você.</p><Link to="/como-funciona" className="text-link">Descubra como funciona <ArrowRight size={17}/></Link></section>
 </main>;
}

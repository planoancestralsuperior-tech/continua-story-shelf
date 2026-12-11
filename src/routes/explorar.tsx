import { createFileRoute } from '@tanstack/react-router';
import { Search } from 'lucide-react';
import { stories } from '../lib/stories';
import { StoryCard } from '../components/continua/story-card';
export const Route = createFileRoute('/explorar')({
 validateSearch: (s: Record<string, unknown>): { q?: string; genre?: string } => ({ ...(typeof s['q'] === 'string' ? { q: s['q'] } : {}), ...(typeof s['genre'] === 'string' ? { genre: s['genre'] } : {}) }),
 head: () => ({ meta: [{ title: 'Histórias — CONTINUA.' }, { name: 'description', content: 'Encontre sua próxima história na biblioteca colaborativa CONTINUA.' }, { property: 'og:title', content: 'Histórias — CONTINUA.' }, { property: 'og:description', content: 'Encontre uma história e descubra o próximo capítulo.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Explore,
});
function Explore() {
 const { q = '', genre = '' } = Route.useSearch();
 const navigate = Route.useNavigate();
 const filtered = stories.filter(s => (!genre || genre === s.genre) && `${s.title} ${s.genre} ${s.synopsis}`.toLocaleLowerCase('pt-BR').includes(q.toLocaleLowerCase('pt-BR')));
 return <main className="interior-page"><span className="eyebrow">A PRÓXIMA PÁGINA ESPERA POR VOCÊ</span><h1>Encontre a sua história.</h1><p className="page-intro">Mundos diferentes. Pessoas reais. Infinitas possibilidades de continuar.</p><label className="search-field"><Search size={20}/><input aria-label="Pesquisar histórias" placeholder="Busque por título, gênero ou uma ideia..." value={q} onChange={e => navigate({ to: '/explorar', search: prev => ({ ...prev, q: e.target.value }) })}/></label><div className="genre-filters" aria-label="Gêneros literários">{['Todas', ...stories.map(s => s.genre)].map(g => <button key={g} aria-pressed={(genre || 'Todas') === g} onClick={() => navigate({ to: '/explorar', search: prev => ({ ...prev, genre: g === 'Todas' ? '' : g }) })}>{g}</button>)}</div><div className="explore-grid">{filtered.map(s => <StoryCard key={s.slug} story={s}/>)}</div>{filtered.length === 0 && <p className="empty-message">Nenhuma história encontrada. Experimente outro título ou gênero.</p>}<p className="demo-note">Estas cinco histórias e seus números são exemplos de demonstração.</p></main>;
}

import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft, BookOpen, Pencil, UsersRound } from 'lucide-react';
import { useState } from 'react';
import { stories } from '../lib/stories';
export const Route = createFileRoute('/historia/$slug')({
 loader: ({ params }) => { const story = stories.find(s => s.slug === params.slug); if (!story) throw notFound(); return story; },
 head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title ?? 'História'} — CONTINUA.` }, { name: 'description', content: loaderData?.synopsis ?? 'Descubra histórias na CONTINUA.' }, { property: 'og:title', content: `${loaderData?.title ?? 'História'} — CONTINUA.` }, { property: 'og:description', content: loaderData?.synopsis ?? 'Histórias escritas em comunidade.' }, { property: 'og:type', content: 'article' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: StoryPage,
 notFoundComponent: () => <main className="interior-page"><h1>História não encontrada.</h1><Link to="/explorar" className="text-link">Voltar às histórias</Link></main>,
 errorComponent: () => <main className="interior-page"><h1>Não foi possível abrir esta história.</h1><Link to="/explorar" className="text-link">Voltar às histórias</Link></main>,
});
function StoryPage() {
 const story = Route.useLoaderData();
 const [writing, setWriting] = useState(false);
 return <main className="interior-page reading-page"><Link to="/explorar" className="text-link back-link"><ArrowLeft size={17}/>Todas as histórias</Link><div className="story-introduction"><img src={story.cover} width={197} height={164} alt={`Capa de ${story.title}`}/><div><span className="eyebrow">{story.genre} · EM ANDAMENTO</span><h1>{story.title}</h1><p>{story.synopsis}</p><span className="collaborator-count"><UsersRound size={17}/>{story.collaborators} colaboradores · demonstração</span><a href="#leitura" className="primary-button"><BookOpen size={18}/>Começar a ler</a></div></div><section id="leitura" className="reading-content"><span className="eyebrow">CAPÍTULO 1 · TRECHO DEMONSTRATIVO</span><h2>Todo começo é um convite.</h2>{story.excerpt.split('\n\n').map(p => <p key={p}>{p}</p>)}<span className="reading-author">Texto fictício criado para apresentar a experiência de leitura.</span></section><section className="writing-invitation"><Pencil size={25}/><h2>Agora é sua vez de continuar.</h2><p>Uma nova ideia pode mudar o rumo de toda a história.</p><button className="primary-button" onClick={() => setWriting(!writing)}>{writing ? 'Fechar informações' : 'Quero continuar essa história'}</button>{writing && <p className="feature-note" role="status">Esta é uma prévia de leitura. A escrita com conta pessoal, reserva de participação e publicação será disponibilizada em uma próxima etapa. Nenhum crédito será utilizado.</p>}</section></main>;
}

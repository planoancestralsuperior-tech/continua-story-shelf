import { Link } from '@tanstack/react-router';
import { ArrowRight, UsersRound } from 'lucide-react';
import type { Story } from '../../lib/stories';

export function StoryCard({ story }: { story: Story }) {
  return <article className={`story-card story-${story.tone}`}>
    <Link to="/historia/$slug" params={{ slug: story.slug }} className="cover-link" aria-label={`Ler ${story.title}`}>
      <img src={story.cover} alt={`Capa de ${story.title}`} width={197} height={164} />
      <h3 className="sr-only">{story.title}</h3>
    </Link>
    <div className="story-card-details">
      <span className="genre-badge">{story.genre}</span>
      <span className="collaborator-count"><UsersRound size={15} /> {story.collaborators} colaboradores</span>
      <Link className="continue-button" to="/historia/$slug" params={{ slug: story.slug }} aria-label={`Continuar ${story.title}`}>Continuar <ArrowRight size={14}/></Link>
    </div>
  </article>;
}

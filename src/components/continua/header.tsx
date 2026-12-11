import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Bell, CreditCard, Menu, UserRound, UsersRound, X } from 'lucide-react';
import brand from '../../assets/brand-header-original.png.asset.json';

export function Header() {
  const [panel, setPanel] = useState<'credits' | 'notifications' | 'profile' | null>(null);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!panel) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setPanel(null); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [panel]);
  return <>
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="header-brand" aria-label="CONTINUA. — Início"><img src={brand.url} width={157} height={37} alt="CONTINUA."/></Link>
        <nav className={menu ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal" onClick={() => setMenu(false)}>
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: 'nav-active' }}>Início</Link>
          <Link to="/como-funciona" activeProps={{ className: 'nav-active' }}>Como funciona</Link>
          <Link to="/explorar" activeProps={{ className: 'nav-active' }}>Histórias</Link>
          <Link to="/comunidade" activeProps={{ className: 'nav-active' }}><UsersRound size={19}/> Comunidade</Link>
        </nav>
        <div className="header-actions">
          <button className="credit-button" onClick={() => setPanel('credits')} aria-label="120 créditos — demonstração"><CreditCard size={16}/><span>120 créditos</span></button>
          <button className="notification-button icon-button" aria-label="Notificações" onClick={() => setPanel('notifications')}><Bell size={23}/><i/></button>
          <button className="profile-button icon-button" aria-label="Meu perfil" onClick={() => setPanel('profile')}><UserRound size={23}/></button>
          <button className="mobile-menu icon-button" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>
    {panel && <div className="modal-backdrop" onClick={() => setPanel(null)}>
      <section className="info-modal" role="dialog" aria-modal="true" aria-labelledby="panel-title" onClick={e => e.stopPropagation()}>
        <button autoFocus className="modal-close icon-button" aria-label="Fechar" onClick={() => setPanel(null)}><X/></button>
        <span className="eyebrow">PRÉVIA DA CONTINUA.</span>
        <h2 id="panel-title">{panel === 'credits' ? 'Sua carteira de créditos' : panel === 'notifications' ? 'Suas notificações' : 'Seu espaço na história'}</h2>
        <p>{panel === 'credits' ? 'Os 120 créditos da tela são ilustrativos, como na referência enviada. Não representam um saldo real e nenhuma cobrança está disponível nesta demonstração.' : panel === 'notifications' ? 'Aqui você poderá acompanhar novas continuações e novidades das histórias que seguir. Ainda não há notificações reais nesta demonstração.' : 'Aqui será o seu perfil de escritor, com suas histórias e contribuições. Contas e acesso pessoal ainda não estão disponíveis nesta demonstração.'}</p>
        <button className="primary-button" onClick={() => setPanel(null)}>Entendi</button>
      </section>
    </div>}
  </>;
}

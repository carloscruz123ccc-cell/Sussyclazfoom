import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const games = [
  { id: 1, title: 'Obby Parkour', category: 'Arcade', tag: 'SKILL', art: '🏙️', color: 'city', description: 'Jump, dodge, and make your way through a floating obstacle course.' },
  { id: 2, title: 'Racing Zone', category: 'Racing', tag: 'SPEED', art: '🏎️', color: 'race', description: 'Hit the neon highway and chase your fastest lap.' },
  { id: 3, title: 'Retro World', category: 'Adventure', tag: 'EXPLORE', art: '🌳', color: 'retro', description: 'Explore a colorful pixel world packed with surprises.' },
  { id: 4, title: 'Combat Arena', category: 'Action', tag: 'ACTION', art: '⚡', color: 'arena', description: 'Test your timing in a fast-paced arena challenge.' },
  { id: 5, title: 'Neon Drift', category: 'Racing', tag: 'DRIFT', art: '🌆', color: 'drift', description: 'Slide around glowing corners in a midnight city.' },
  { id: 6, title: 'Pixel Quest', category: 'Adventure', tag: 'QUEST', art: '🗡️', color: 'quest', description: 'A tiny hero, a huge map, and a whole lot to discover.' },
];
const categories = ['All Games', 'Arcade', 'Racing', 'Adventure', 'Action'];
function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All Games');
  const [selected, setSelected] = useState(null);
  const filtered = useMemo(() => games.filter(g => (category === 'All Games' || g.category === category) && (g.title + ' ' + g.category).toLowerCase().includes(query.toLowerCase())), [category, query]);
  const scrollToGames = () => document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' });
  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#home" aria-label="SussyClazfoom home"><span className="brand-crown">♛</span><span>SUSSY<span>CLAZFOOM</span></span></a>
      <nav><a className="active" href="#home">Home</a><a href="#games">Games</a><a href="#about">About</a></nav>
      <div className="top-actions"><label className="searchbox"><span>⌕</span><input aria-label="Search games" placeholder="Search games..." value={query} onChange={e => {setQuery(e.target.value); scrollToGames();}} /></label><button className="btn btn-small" onClick={scrollToGames}>PLAY NOW <span>↗</span></button></div>
    </header>
    <main id="home">
      <section className="hero">
        <div className="hero-overlay"></div><div className="hero-copy"><div className="eyebrow"><i></i> WELCOME TO THE ZONE <i></i></div><h1>PLAY WITHOUT<br/><em>LIMITS.</em></h1><p>Your next favorite game is one click away.<br/>Find your zone. Set your high score. Run it back.</p><button className="btn" onClick={scrollToGames}><span className="controller">▣</span> EXPLORE GAMES <b>→</b></button></div>
        <div className="hero-stamp"><span>SC</span><small>EST. 2026<br/>GAME ON</small></div>
        <div className="hero-bottom"><span>01 / DISCOVER</span><span>BUILT FOR THE NEXT ROUND</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section className="games-section" id="games">
        <div className="section-head"><div><div className="eyebrow red">THE ARCADE <span>✦</span></div><h2>FIND YOUR <em>GAME.</em></h2></div><div className="section-note">PICK A GAME.<br/><b>MAKE IT YOURS.</b></div></div>
        <div className="filters" role="group" aria-label="Filter games">{categories.map(c => <button key={c} className={category === c ? 'filter active-filter' : 'filter'} onClick={() => setCategory(c)}>{c}</button>)}</div>
        {filtered.length ? <div className="game-grid">{filtered.map(g => <article className="game-card" key={g.id}><div className={`game-art ${g.color}`}><span className="art-tag">{g.tag}</span><span className="art-emoji">{g.art}</span><span className="art-lines"></span></div><div className="game-info"><div><h3>{g.title}</h3><span>{g.category}</span></div><button aria-label={`Open ${g.title}`} className="play-icon" onClick={() => setSelected(g)}>▶</button></div></article>)}</div> : <div className="empty-state">No games match that search. Try another name.</div>}
        <div className="arcade-foot"><span>SHOWING {filtered.length} GAMES</span><span className="pulse-dot"></span><span>MORE LEVELS LOADING...</span></div>
      </section>
      <section className="about" id="about"><div className="about-mark">SC<span>✦</span></div><div><div className="eyebrow red">THE SUSSyclazfoom CODE</div><h2>GOOD GAMES.<br/><em>GOOD ENERGY.</em></h2><p>SussyClazfoom is your spot to discover browser games, find something new, and jump straight into the fun. No long intro. Just game time.</p></div><div className="about-side">PLAY<br/><b>WITHOUT</b><br/>LIMITS<span>_</span></div></section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-crown">♛</span><span>SUSSY<span>CLAZFOOM</span></span></a><span>© 2026 SUSSYCLAZFOOM</span><span className="footer-tag">PLAY WITHOUT LIMITS. <b>✦</b></span></footer>
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close">×</button><div className={`modal-art ${selected.color}`}>{selected.art}</div><div className="eyebrow red">{selected.category} / {selected.tag}</div><h2 id="modal-title">{selected.title}</h2><p>{selected.description}</p><div className="notice">This game card is ready for its game link. Add your game URL in <code>src/main.jsx</code> when you have it.</div><button className="btn" onClick={() => setSelected(null)}>BACK TO THE ARCADE</button></div></div>}
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);

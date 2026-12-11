import { useMemo, useState } from 'react'
import {
  Activity, BarChart3, Bell, ChevronDown, ChevronRight, CircleHelp,
  ClipboardList, Crosshair, LayoutDashboard, Menu, Search, Shield,
  SlidersHorizontal, Sparkles, Target, Users, X, Zap
} from 'lucide-react'

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Match Centre', icon: ClipboardList },
  { label: 'Predictions', icon: Target },
  { label: 'Tactical Lab', icon: Crosshair },
  { label: 'Teams & Lineups', icon: Users },
]

const markets = ['All markets', '1X2', 'Double chance', 'BTTS', 'Over 1.5', 'Over 2.5', 'Under 3.5', 'Corners']

const demoMatches = [
  { home: 'Northbridge FC', away: 'Riverside United', league: 'Premier League', time: 'Demo fixture', form: 'W W D L W', homePct: 46, drawPct: 28, awayPct: 26, market: 'Over 1.5', note: 'Illustrative data only' },
  { home: 'Capital City', away: 'Harbour Town', league: 'La Liga', time: 'Demo fixture', form: 'D W W L D', homePct: 39, drawPct: 31, awayPct: 30, market: 'BTTS', note: 'Illustrative data only' },
  { home: 'Eastvale', away: 'Mountain Rovers', league: 'Serie A', time: 'Demo fixture', form: 'W L W W D', homePct: 52, drawPct: 25, awayPct: 23, market: 'Double chance', note: 'Illustrative data only' },
]

function StatCard({ label, value, detail, icon: Icon }) {
  return <div className="stat-card">
    <div className="stat-top"><span>{label}</span><Icon size={17} /></div>
    <strong>{value}</strong>
    <small>{detail}</small>
  </div>
}

function App() {
  const [active, setActive] = useState('Overview')
  const [market, setMarket] = useState('All markets')
  const [search, setSearch] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const [league, setLeague] = useState('All competitions')

  const matches = useMemo(() => demoMatches.filter(match => {
    const matchesSearch = (match.home + ' ' + match.away).toLowerCase().includes(search.toLowerCase())
    const matchesMarket = market === 'All markets' || match.market === market
    const matchesLeague = league === 'All competitions' || match.league === league
    return matchesSearch && matchesMarket && matchesLeague
  }), [market, search, league])

  return <div className="app-shell">
    <aside className={mobileNav ? 'sidebar open' : 'sidebar'}>
      <div className="brand"><div className="brand-mark"><Activity size={21} /></div><span>hey-day</span><button className="mobile-close" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{navItems.map(({ label, icon: Icon }) => <button key={label} className={active === label ? 'nav-link active' : 'nav-link'} onClick={() => { setActive(label); setMobileNav(false) }}><Icon size={18}/><span>{label}</span>{label === 'Match Centre' && <span className="nav-count">03</span>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="data-status"><span className="status-dot"></span><div><b>Data connection</b><small>Not connected yet</small></div></div>
        <div className="profile"><div className="avatar">H</div><div><b>Hey-day user</b><small>Free workspace</small></div><ChevronDown size={16}/></div>
      </div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <button className="menu-button" onClick={() => setMobileNav(true)}><Menu size={20}/></button>
        <div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{active}</b></div>
        <div className="top-actions"><button className="icon-button" aria-label="Help"><CircleHelp size={18}/></button><button className="icon-button" aria-label="Notifications"><Bell size={18}/></button><div className="avatar small">H</div></div>
      </header>

      <div className="content">
        <section className="welcome-row">
          <div><div className="eyebrow"><Sparkles size={14}/> FOOTBALL INTELLIGENCE</div><h1>{active === 'Overview' ? 'Matchday overview' : active}</h1><p className="muted">Turn match data into clearer football insights.</p></div>
          <button className="date-button"><Activity size={16}/> Data status <span className="pill muted-pill">Demo mode</span></button>
        </section>

        <section className="notice"><div className="notice-icon"><Shield size={18}/></div><div><b>Demo workspace — no live match data yet</b><p>These sample fixtures and percentages are illustrative placeholders, not real predictions. Connect a verified football data source before using this dashboard for decisions.</p></div></section>

        <section className="stats-grid">
          <StatCard label="Fixtures tracked" value="—" detail="Waiting for data source" icon={ClipboardList}/>
          <StatCard label="Predictions generated" value="—" detail="Model not connected" icon={Target}/>
          <StatCard label="Model accuracy" value="—" detail="Requires historical testing" icon={BarChart3}/>
          <StatCard label="Data freshness" value="—" detail="No live feed connected" icon={Zap}/>
        </section>

        <section className="section-heading"><div><div className="eyebrow">ANALYSIS HUB</div><h2>Match centre</h2><p className="muted">Explore example match analysis and prediction markets.</p></div><button className="outline-button"><SlidersHorizontal size={16}/> Filters</button></section>

        <section className="filter-panel">
          <div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search teams..." /></div>
          <select value={league} onChange={e => setLeague(e.target.value)}><option>All competitions</option><option>Premier League</option><option>La Liga</option><option>Serie A</option></select>
        </section>
        <div className="market-tabs">{markets.map(item => <button key={item} onClick={() => setMarket(item)} className={market === item ? 'market-tab selected' : 'market-tab'}>{item}</button>)}</div>

        <section className="match-list">{matches.length ? matches.map((match, index) => <article className="match-card" key={match.home}>
          <div className="match-meta"><span>{match.league}</span><span className="demo-tag">DEMO</span><span>{match.time}</span></div>
          <div className="match-main"><div className="teams"><div className="team-row"><div className="team-badge">{match.home.slice(0,1)}</div><b>{match.home}</b></div><div className="team-row"><div className="team-badge">{match.away.slice(0,1)}</div><b>{match.away}</b></div></div><div className="probability"><div className="prob-label"><span>1</span><b>{match.homePct}%</b></div><div className="prob-label"><span>X</span><b>{match.drawPct}%</b></div><div className="prob-label"><span>2</span><b>{match.awayPct}%</b></div></div><button className="details-button" onClick={() => setActive('Match Centre')}>Analyse <ChevronRight size={15}/></button></div>
          <div className="match-footer"><span>Recent form <b>{match.form}</b></span><span className="market-hint">Example market: {match.market}</span><span>{match.note}</span></div>
        </article>) : <div className="empty-state">No demo matches match those filters. Try another search or market.</div>}</section>

        <section className="lower-grid">
          <div className="panel"><div className="panel-heading"><div><div className="eyebrow">TACTICAL INTELLIGENCE</div><h3>Low-block analysis</h3></div><Crosshair size={19}/></div><p className="muted">Assess how teams defend deep and how opponents create chances against compact defensive shapes.</p><div className="coming-soon"><Shield size={18}/><span>Awaiting team and event data</span></div></div>
          <div className="panel"><div className="panel-heading"><div><div className="eyebrow">SQUAD INTELLIGENCE</div><h3>Teams & lineups</h3></div><Users size={19}/></div><p className="muted">Lineups, injuries, suspensions, formations and player availability will appear here when a data source is connected.</p><div className="coming-soon"><Users size={18}/><span>Lineup feed not connected</span></div></div>
        </section>
        <footer>HEY-DAY <span>Build with evidence. Never assume certainty.</span></footer>
      </div>
    </main>
  </div>
}

export default App

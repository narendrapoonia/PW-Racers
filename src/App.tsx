import { useMemo, useState } from 'react';
import { racers, type Racer } from './data/characters';
import { Flag, Gamepad2, Gauge, Volume2, VolumeX, Users, Trophy, Zap, ChevronRight, RotateCcw } from 'lucide-react';

type Tab = 'garage' | 'lobby' | 'race';

function App() {
  const [selected, setSelected] = useState<Racer>(racers[0]);
  const [tab, setTab] = useState<Tab>('garage');
  const [dialogue, setDialogue] = useState(racers[0].intro);
  const [muted, setMuted] = useState(false);
  const [roomCode, setRoomCode] = useState('');
  const [playerName, setPlayerName] = useState('Player 1');
  const [raceStarted, setRaceStarted] = useState(false);

  const say = (line: string) => {
    setDialogue(line);
    if (!muted && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(line);
      utterance.lang = 'en-IN';
      utterance.rate = 1.03;
      window.speechSynthesis.speak(utterance);
    }
  };

  const randomLine = () => {
    const line = selected.racing[Math.floor(Math.random() * selected.racing.length)];
    say(line);
  };

  const fakeSlots = useMemo(() => Array.from({ length: 8 }, (_, i) => i), []);

  return (
    <main className="app-shell">
      <div className="grid-glow" />
      <header className="topbar">
        <div className="brand"><div className="brand-mark">PW</div><div><strong>PW RACERS</strong><span>ARCADE COMBAT RACING</span></div></div>
        <div className="top-status"><span className="live-dot" /> MULTIPLAYER EDITION <b>8 MAX</b></div>
        <button className="icon-button" onClick={() => setMuted(v => !v)} aria-label="Toggle voice">
          {muted ? <VolumeX size={18}/> : <Volume2 size={18}/>}
        </button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Zap size={14}/> THE TRACK IS YOUR CLASSROOM</div>
          <h1>START YOUR<br/><em>ENGINES.</em></h1>
          <p>Eight racers. One track. Zero boring laps.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => setTab('garage')}><Gamepad2 size={18}/> CHOOSE RACER</button>
            <button className="secondary-btn" onClick={() => setTab('lobby')}><Users size={18}/> MULTIPLAYER LOBBY</button>
          </div>
          <div className="stats-row"><div><strong>08</strong><span>CHARACTERS</span></div><div><strong>03</strong><span>GAME MODES*</span></div><div><strong>∞</strong><span>REMATCHES</span></div></div>
          <small className="note">*Lobby and character-selection starter build. Online racing requires backend setup.</small>
        </div>
        <div className="hero-art">
          <div className="speed-ring"><span>PW</span><small>RACING CLUB</small></div>
          <div className="car-shape"><div className="car-window"/><div className="car-light"/><div className="wheel wheel-a"/><div className="wheel wheel-b"/></div>
          <div className="speed-lines"/>
          <div className="hero-tag"><Gauge size={16}/> FULL THROTTLE</div>
        </div>
      </section>

      <nav className="tabs">
        <button className={tab === 'garage' ? 'active' : ''} onClick={() => setTab('garage')}>01 / CHARACTER GARAGE</button>
        <button className={tab === 'lobby' ? 'active' : ''} onClick={() => setTab('lobby')}>02 / MULTIPLAYER LOBBY</button>
        <button className={tab === 'race' ? 'active' : ''} onClick={() => setTab('race')}>03 / RACE BRIEFING</button>
      </nav>

      {tab === 'garage' && <section className="content-grid">
        <div className="roster-panel">
          <div className="section-heading"><div><span className="eyebrow">SELECT YOUR DRIVER</span><h2>THE ROSTER <span>08</span></h2></div><span className="subtle">SELECT ONE RACER</span></div>
          <div className="character-grid">
            {racers.map(r => <button key={r.id} className={`character-card ${selected.id === r.id ? 'selected' : ''}`} onClick={() => {setSelected(r); say(r.intro);}}>
              <div className="avatar" style={{'--accent': r.color} as React.CSSProperties}><span>{r.initials}</span><i/></div>
              <div className="card-info"><strong>{r.name}</strong><span>{r.department}</span>{r.interest && <small>＋ {r.interest}</small>}</div>
              <span className="card-number">0{r.id}</span>
            </button>)}
          </div>
        </div>
        <aside className="profile-panel">
          <div className="profile-top"><span className="eyebrow">DRIVER PROFILE / 0{selected.id}</span><span className="available">AVAILABLE</span></div>
          <div className="big-avatar" style={{'--accent': selected.color} as React.CSSProperties}><span>{selected.initials}</span><div className="orbit orbit-one"/><div className="orbit orbit-two"/></div>
          <h2>{selected.name}</h2><p className="role">{selected.department}{selected.interest ? ` • ${selected.interest}` : ''}</p>
          <div className="tagline">{selected.tagline}</div>
          <div className="dialogue-box"><span>CHARACTER VOICE</span><p>“{dialogue}”</p><button onClick={() => say(selected.intro)}><Volume2 size={14}/> PLAY INTRO</button></div>
          <div className="profile-actions"><button className="secondary-btn compact" onClick={randomLine}>RANDOM RACE LINE</button><button className="primary-btn compact" onClick={() => setTab('lobby')}>SELECT RACER <ChevronRight size={16}/></button></div>
        </aside>
      </section>}

      {tab === 'lobby' && <section className="lobby-panel">
        <div className="section-heading"><div><span className="eyebrow">ONLINE COMPETITION</span><h2>RACE LOBBY <span>8 MAX</span></h2></div><span className="subtle">PRIVATE ROOM</span></div>
        <div className="lobby-controls">
          <label>YOUR DISPLAY NAME<input value={playerName} onChange={e => setPlayerName(e.target.value)} maxLength={18}/></label>
          <label>ROOM CODE<input value={roomCode} onChange={e => setRoomCode(e.target.value.toUpperCase())} placeholder="ENTER ROOM CODE" maxLength={8}/></label>
          <button className="primary-btn" onClick={() => setRoomCode(Math.random().toString(36).slice(2,8).toUpperCase())}>CREATE ROOM CODE</button>
          <button className="secondary-btn" onClick={() => alert('Room-code UI is ready. Connect Supabase Realtime to enable real online rooms.')}>JOIN ROOM</button>
        </div>
        <div className="slot-grid">{fakeSlots.map((slot) => <div className={`slot ${slot === 0 ? 'occupied' : ''}`} key={slot}><span className="slot-no">SLOT 0{slot+1}</span>{slot === 0 ? <><div className="mini-avatar" style={{'--accent': selected.color} as React.CSSProperties}>{selected.initials}</div><strong>{playerName || 'Player 1'}</strong><small>{selected.name}</small><b>YOU</b></> : <><div className="empty-avatar">+</div><strong>WAITING FOR PLAYER</strong><small>Open slot</small></>}</div>)}</div>
        <p className="backend-warning">This starter includes the lobby interface only. Real cross-device rooms and synchronized 8-player races need Supabase credentials plus a trusted multiplayer game server.</p>
      </section>}

      {tab === 'race' && <section className="race-panel">
        <div className="section-heading"><div><span className="eyebrow">NEXT EVENT</span><h2>RACE BRIEFING</h2></div><span className="available">READY TO RACE</span></div>
        <div className="track-card"><div className="track-visual"><div className="track-road"><span/><span/></div><Flag size={42}/></div><div><span className="eyebrow">TRACK 01</span><h2>NEON CITY CIRCUIT</h2><p>Night lights • Sharp turns • High-speed straights</p><div className="track-stats"><span><Gauge size={15}/> 3 LAPS</span><span><Users size={15}/> 8 RACERS</span><span><Trophy size={15}/> FIRST TO FINISH</span></div></div></div>
        <div className="selected-racer"><div className="mini-avatar" style={{'--accent': selected.color} as React.CSSProperties}>{selected.initials}</div><div><small>YOUR SELECTED RACER</small><strong>{selected.name}</strong><span>{selected.department}</span></div><button className="secondary-btn compact" onClick={() => setTab('garage')}>CHANGE</button></div>
        <div className="dialogue-box wide"><span>RACE-DAY LINE</span><p>“{raceStarted ? selected.victory : selected.intro}”</p><button onClick={() => {setRaceStarted(false); say(selected.intro);}}><RotateCcw size={14}/> RESET BRIEFING</button></div>
        <button className="primary-btn start-btn" onClick={() => {setRaceStarted(true); say(selected.racing[0]);}}> <Flag size={17}/> {raceStarted ? 'RACE BRIEFING STARTED' : 'START LOCAL DEMO BRIEFING'}</button>
        <p className="backend-warning">This button demonstrates the race flow only; it does not start an online 3D race yet.</p>
      </section>}

      <footer><span>© PW RACERS • BUILT FOR THE LOVE OF RACING</span><span>CHOOSE YOUR RACER. OWN THE TRACK.</span></footer>
    </main>
  );
}

export default App;

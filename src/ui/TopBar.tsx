import { useGame } from '../store/useGame';
import { formatDate } from '../engine';

export function TopBar() {
  const game = useGame((s) => s.game)!;
  const speed = useGame((s) => s.speed);
  const setSpeed = useGame((s) => s.setSpeed);
  const step = useGame((s) => s.step);
  const instId = useGame((s) => s.installationId);
  const setInst = useGame((s) => s.setInstallation);
  const setTab = useGame((s) => s.setTab);
  const setMenu = useGame((s) => s.setMenu);
  const raids = game.threat.raids;
  const tracking = raids.reduce((a, r) => a + r.ships, 0);
  const nextEta = raids.length ? Math.min(...raids.map((r) => r.arriveDay)) - game.day : 0;
  const insts = Object.values(game.installations);

  return (
    <header className="topbar">
      <div className="topbar-row">
        <button className="iconbtn" onClick={() => setMenu(true)} aria-label="Menu">☰</button>
        <label className="inst-select">
          <span className="inst-label">INSTALLATION:</span>
          <select value={instId} onChange={(e) => { setInst(e.target.value); setTab('base'); }}>
            {insts.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
          </select>
        </label>
        <div className="clock">
          <div className="clock-date">{formatDate(game.day)}</div>
          <div className="clock-day">DAY {game.day}</div>
        </div>
      </div>
      <div className="topbar-row controls">
        <button className="btn btn-step" onClick={() => { setSpeed('paused'); step(); }} disabled={!!game.outcome}>Next day</button>
        <button className={`btn ${speed === 'run' ? 'active' : ''}`} onClick={() => setSpeed(speed === 'run' ? 'paused' : 'run')} disabled={!!game.outcome} aria-label={speed === 'run' ? 'Pause' : 'Run'}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d={speed === 'run' ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M5 3v18l15-9z'} /></svg>
        </button>
        <button className={`btn ${speed === 'fast' ? 'active' : ''}`} onClick={() => setSpeed(speed === 'fast' ? 'paused' : 'fast')} disabled={!!game.outcome} aria-label={speed === 'fast' ? 'Pause' : 'Fast forward'}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d={speed === 'fast' ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M1 4v16l11-8zM12 4v16l11-8z'} /></svg>
        </button>
        <button className={`tracking ${tracking ? 'hot' : ''}`} onClick={() => { setTab('base'); setInst('moonbase'); }}>
          {tracking ? 'RAID ' + tracking : 'All clear'}{tracking ? ` · ETA ${nextEta}d` : ''}
        </button>
      </div>
      {tracking > 0 && <div className="alert-strip"><span>ALERT</span></div>}
    </header>
  );
}

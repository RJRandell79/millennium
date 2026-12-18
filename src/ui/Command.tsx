import { useRef, useState } from 'react';
import { useGame, type Tab } from '../store/useGame';
import { DEPT_NAMES, type DeptId, type Installation } from '../engine';

const icons: Record<Tab,string> = {
  base: 'M2 19h20M4 16v-3a8 8 0 0 1 16 0v3H4Zm5 0v-5h6v5M12 5V2',
  map: 'M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM3 18C-2 11 17 0 21 6S7 25 3 18ZM18 17l2 2',
  fleet: 'M12 2 3 19l9-4 9 4L12 2Zm0 1v12m-3 5h6',
  research: 'M8 3h8m-6 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8m-5 3h1',
  build: 'M3 21h18M6 21v-4l5-5-4-5 4-4 6 6v4m-3 3v-3h6v3M5 17h6v4M9 9l4-4',
  log: 'M3 7a10 10 0 0 0 14 14L3 7Zm8 6 5-5M14 3a7 7 0 0 1 7 7M7 17l-4 4h8',
  archive: 'M3 4h18v5H3Zm2 5v11h14V9M9 13h6',
};

export function Icon({ id }: { id: Tab }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={icons[id]} /></svg>;
}

const titles = { map: 'Solar system', fleet: 'Flight deck', research: 'Research', build: 'Production', log: 'Signals', archive: 'Recovered records' };

export function StationHeader({ tab }: { tab: Exclude<Tab,'base'> }) {
  const game = useGame(s => s.game)!;
  const installations = Object.keys(game.installations).length;
  const details = {
    map: installations === 1 ? '1 installation' : installations + ' installations',
    fleet: Object.keys(game.ships).length + ' craft',
    research: game.research.done.length + ' completed',
    build: game.queue.length + ' / 12 queued',
    log: game.messages.length === 1 ? '1 transmission' : game.messages.length + ' transmissions',
    archive: game.archive.length + ' fragments',
  };
  return <header className="station">
    <Icon id={tab} /><h1>{titles[tab]}</h1><span>{details[tab]}</span>
  </header>;
}

const sites: [DeptId,number,number][] = [
  ['energy',17,26], ['refinery',21,45], ['lifeSupport',16,70],
  ['research',57,23], ['defence',82,32], ['flightDeck',79,56], ['production',49,69],
];

export function MoonSurface({ inst }: { inst: Installation }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [labels, toggleLabels] = useState(true);
  const setSpeed = useGame(s => s.setSpeed);
  function expand() {
    const dialog = viewer.current;
    if (!dialog) return;
    setSpeed('paused');
    dialog.showModal();
    dialog.scrollLeft = (dialog.scrollWidth - dialog.clientWidth) / 2;
  }
  const restoration = useGame(s => s.game!.earth.progress);
  const setTab = useGame(s => s.setTab);
  function visit(id: DeptId) {
    if (id === 'research') return setTab('research');
    if (id === 'production') return setTab('build');
    if (id === 'flightDeck') return setTab('fleet');
    const target = document.getElementById('dept-' + id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'center' });
  }
  return <div className="surface" role="group" aria-label="Moonbase exterior">
    <div className="earthlight" style={{opacity: Math.min(1, restoration / 100)}} />
    <dialog className="viewer" ref={viewer} aria-label="Moonbase panorama">
      <div className="panorama" />
      <button className="markers" onClick={() => viewer.current?.close()}>Close view</button>
    </dialog>
    <button className="markers expand" onClick={expand}>Expand</button>
    <button className="markers" aria-pressed={labels} onClick={() => toggleLabels(!labels)}>Labels {labels ? 'on' : 'off'}</button>
    {labels && sites.map(([id,x,y]) => {
      const dept = inst.depts[id]!;
      const state = !dept.online ? 'Offline' : dept.damage ? 'Damaged' : (inst.report.deptEff[id] ?? 1) < 0.95 ? 'Reduced output' : '';
      return <button key={id} className={'site' + (state ? ' issue' : '')}
        style={{left:x+'%',top:y+'%'}} onClick={() => visit(id)}
        aria-label={DEPT_NAMES[id] + (state ? ', ' + state : '')}>
        <span>{state && '! '}{DEPT_NAMES[id]}</span>
      </button>;
    })}
    <div className="surface-readout">Solar ×{inst.equipment.solar} · Hab ×{inst.equipment.habitat} · Laser ×{inst.equipment.lasers} · Shield ×{inst.equipment.shields}</div>
  </div>;
}

export function FlightLead() {
  return <div className="pilot"><span>Sana Mirza<small>Flight lead · Moonbase</small></span></div>;
}

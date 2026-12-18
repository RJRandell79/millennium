import { Icon } from './Command';
import { useGame, type Tab } from '../store/useGame';

const TABS: { id: Tab; label: string }[] = [
  { id: 'base', label: 'Base' },
  { id: 'map', label: 'System' },
  { id: 'fleet', label: 'Fleet' },
  { id: 'research', label: 'Research' },
  { id: 'build', label: 'Build' },
  { id: 'log', label: 'Log' },
  { id: 'archive', label: 'Archive' },
];

export function TabBar() {
  const tab = useGame((s) => s.tab);
  const setTab = useGame((s) => s.setTab);
  const unread = useGame((s) => s.game?.unread ?? 0);
  const idleResearch = useGame((s) => !s.game?.research.current);
  const emptyQueue = useGame((s) => s.game?.queue.length === 0);
  const unreadDocs = useGame((s) => s.game?.archive.filter((e) => e.firstReadDay === undefined).length ?? 0);
  return (
    <nav className="tabbar">
      {TABS.map((t) => {
        const badge = t.id === 'log' && unread ? String(Math.min(99, unread))
          : t.id === 'archive' && unreadDocs ? String(unreadDocs)
          : t.id === 'research' && idleResearch ? '!' : t.id === 'build' && emptyQueue ? '!' : '';
        return (
          <button key={t.id} aria-current={tab === t.id ? 'page' : undefined} className={`tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
            <Icon id={t.id} />
            <span className="tab-label">{t.label}</span>
            {badge && <span className="badge">{badge}</span>}
          </button>
        );
      })}
    </nav>
  );
}

import { NavLink } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchHealth } from '../api/health';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: '⊞' },
  { to: '/devices', label: 'Devices', icon: '⎚' },
  { to: '/sensors', label: 'Sensors', icon: '◉' },
  { to: '/alarms', label: 'Alarms', icon: '⚠' },
  { to: '/lots', label: 'Lot Tracking', icon: '⧉' },
  { to: '/history', label: 'Historique', icon: '⏱' },
];

export default function Sidebar() {
  const { isError } = useQuery({
    queryKey: ['health'],
    queryFn: fetchHealth,
    refetchInterval: 5000,
    retry: false,
  });

  const online = !isError;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>RFID Supervision</h1>
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `sidebar-link${isActive ? ' active' : ''}`
            }
          >
            <span className="sidebar-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className={`sidebar-footer ${online ? '' : 'sidebar-footer--offline'}`}>
        <span className={`pulse-dot ${online ? '' : 'pulse-dot--offline'}`} />
        {online ? 'System Online' : 'System Offline'}
      </div>
    </aside>
  );
}

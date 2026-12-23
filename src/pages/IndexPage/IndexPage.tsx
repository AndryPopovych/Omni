import { FC, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MenuCard } from '../../components/MenuCard/MenuCard';

const menuItems = [
  { title: 'SAVED', color: '#79D2E6', icon: '♪' },
  { title: 'ALL', color: '#FF5A5A', icon: '◎' },
  { title: 'AI', color: '#4CC9A6', icon: '⊕' },
  { title: 'DEV', color: '#7C8CFF', icon: '©' },
  { title: 'DESIGN', color: '#FFB703', icon: '▣' },
  { title: 'FILES', color: '#FFE11B', icon: '⊞' },
  { title: 'GAMES', color: '#FF9AC8', icon: '◇' },
  { title: 'SETTINGS', color: '#6CC24A', icon: '⊛' },
];

export const IndexPage: FC = () => {
  const navigate = useNavigate();

  const currentDate = useMemo(() => {
    const date = new Date();
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      day: '2-digit',
      month: 'short',
    };
    return date.toLocaleDateString('en-US', options).replace(',', '');
  }, []);

  return (
    <div className="app-page">
      <header className="omni-header">
        <span className="omni-date">{currentDate}</span>
        <h1 className="omni-logo"><span className="neo-marker">OMNI</span></h1>
      </header>

      <main className="omni-grid">
        {menuItems.map((item) => (
          <MenuCard
            key={item.title}
            title={item.title}
            color={item.color}
            icon={item.icon}
            onClick={() => {
              if (item.title === 'SAVED') {
                navigate('/saved');
              } else if (item.title === 'SETTINGS') {
                navigate('/settings'); // <--- РОЗБЛОКУВАЛИ ПЕРЕХІД
              } else {
                navigate(`/section/${item.title.toLowerCase()}`);
              }
            }}
          />
        ))}
      </main>
    </div>
  );
};
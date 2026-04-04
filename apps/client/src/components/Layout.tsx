import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import espressoBot from '../assets/espresso-bot.svg';
import { navItems } from '../constants/navigation';
import { OveractiveCoach } from './OveractiveCoach';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen text-slate-100 space-bg">
      <header className="sticky top-0 z-40 bg-slate-950/70">
        <div className="w-full md:w-3/4 mx-auto px-4 pt-3 pb-2 space-y-2">
          <div className="header-top-row">
            <div className="header-branding">
              <img src={espressoBot} alt="EMSSpresso Avatar" className="w-20 h-20 md:w-24 md:h-24" />
              <div>
                <h1 className="header-title">EMSSpresso Bot</h1>
                <p className="header-kicker">BOOSTING PRODUCTIVITY ONE SHOT AT A TIME</p>
              </div>
            </div>
            <p className="header-tagline">More Caffeine = More Productivity</p>
          </div>
          <nav className="header-bar">
            {navItems.map((item) => (
              <NavLink key={item} to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(/\s+/g, '-')}`} className="header-link">
                {item}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="w-full md:w-3/4 mx-auto px-4 md:px-8 pt-5 pb-8 space-y-5">{children}</main>
      <footer className="w-full md:w-3/4 mx-auto px-4 md:px-8 pb-6 text-right text-xs text-cyan-200/80 space-y-2">
        <p>Welcome to EMSSpresso.</p>
        <NavLink to="/add-emsspressobot" className="underline underline-offset-4 hover:text-cyan-100 transition-colors">
          &apos;add EMSSPressobot&apos; to your own page.
        </NavLink>
      </footer>
      <OveractiveCoach />
    </div>
  );
}

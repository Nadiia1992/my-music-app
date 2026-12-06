
import React from 'react';
import type { ViewState } from '../../types/models';
import logo from '../../assets/logo.jpg';

interface LayoutProps {
  onNavigate: (view: ViewState) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  onNavigate,
  children,
}) => {
  return (
    <>

      <nav className="main-nav">

        <div className="nav-logo">
          <img src={logo} alt="Logo" />
          <span>Music Portal</span>
        </div>

        <div className="nav-links">
          <button
            onClick={() => onNavigate({ name: 'genres' })}
          >
            Жанри
          </button>

          <button
            onClick={() => onNavigate({ name: 'singers' })}
          >
            Виконавці
          </button>

          <button
            onClick={() => onNavigate({ name: 'songs' })}
          >
            Пісні
          </button>

          <button
            onClick={() => onNavigate({ name: 'users' })}
          >
            Користувачі
          </button>
        </div>

      </nav>

      <main>{children}</main>
    </>
  );
};

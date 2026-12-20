import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/store';
import { logoutUser } from '../../auth/core/usecases/session.usecase';

export const Layout = ({ children }: { children: ReactNode }) => {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  return (
    <>
      <nav className="navbar">
        <b>EventHub</b>
        {user ? (
          <div>
            <Link to="/events">Événements</Link>
            {user.role === 'organizer' && <Link to="/events/new">Créer</Link>}
            <Link to="/profile">Mon profil</Link>
            <button
              className="link"
              onClick={async () => {
                await dispatch(logoutUser());
                navigate('/login');
              }}
            >
              Déconnexion
            </button>
          </div>
        ) : (
          <div>
            <Link to="/login">Connexion</Link>
            <Link to="/register">Inscription</Link>
          </div>
        )}
      </nav>
      <main>{children}</main>
    </>
  );
};

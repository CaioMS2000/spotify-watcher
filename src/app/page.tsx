'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

import CurrentlyPlaying from '@/components/CurrentlyPlaying';
import LoginButton from '@/components/LoginButton';
import { spotify } from '@/lib/spotify';

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{ display_name: string; images: { url: string }[] } | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Verifica se há um token válido
        const userProfile = await spotify.currentUser.profile();
        setUser(userProfile);
        setIsAuthenticated(true);
      } catch {
        console.log('Usuário não autenticado');
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLogout = () => {
    // Limpa o token do localStorage
    localStorage.clear();
    setIsAuthenticated(false);
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-spotify-black">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-spotify-green"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-spotify-black">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-text-primary mb-4">
            Spotify Watcher
          </h1>
          <p className="text-xl text-text-secondary mb-8">
            Veja em tempo real o que você está ouvindo
          </p>
          <LoginButton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-spotify-dark py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {user?.images?.[0]?.url && (
              <Image
                src={user.images[0].url}
                alt={user.display_name}
                width={48}
                height={48}
                className="rounded-full border-2 border-spotify-green"
              />
            )}
            <div>
              <h1 className="text-3xl text-text-primary font-bold">Spotify Watcher</h1>
              {user && (<p className="text-text-secondary font-bold">
                {user.display_name}!
              </p>)}
              
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="bg-spotify-gray hover:bg-spotify-light-gray text-text-primary px-6 py-2 rounded-full transition-colors duration-200"
          >
            Sair
          </button>
        </div>

        {/* Currently Playing */}
        <CurrentlyPlaying />

        {/* Footer */}
        <div className="mt-8 text-center text-text-muted text-sm">
          <p>Atualização automática a cada 3 segundos</p>
        </div>
      </div>
    </div>
  );
}

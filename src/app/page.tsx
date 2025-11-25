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
  const [dominantColor, setDominantColor] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Verifica se há um token válido
        const userProfile = await spotify.currentUser.profile();
        console.log('Perfil do usuário carregado:', userProfile);
        setUser(userProfile);
        setIsAuthenticated(true);
      } catch (e) {
        console.error('Erro ao verificar autenticação:', e);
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
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-green-900">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-white mb-4">
            Spotify Watcher
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Veja em tempo real o que você está ouvindo
          </p>
          <LoginButton />
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-green-900 py-12 px-4 transition-colors duration-1000 ease-in-out"
      style={dominantColor ? { '--tw-gradient-to': dominantColor } as React.CSSProperties : undefined}
    >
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
                className="rounded-full border-2 border-green-500"
              />
            )}
            <div>
              <h1 className="text-3xl font-bold text-white">
                Olá, {user?.display_name}!
              </h1>
              <p className="text-gray-400">Spotify Watcher</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-2 rounded-full transition-colors duration-200"
          >
            Sair
          </button>
        </div>

        {/* Currently Playing */}
        <CurrentlyPlaying onColorChange={setDominantColor} />

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Atualização automática a cada 3 segundos</p>
        </div>
      </div>
    </div>
  );
}

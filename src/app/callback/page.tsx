'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { spotify } from '@/lib/spotify';

export default function CallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // O SDK automaticamente processa o callback e armazena o token
        await spotify.authenticate();

        // Redireciona para a página principal
        router.push('/');
      } catch (error) {
        console.error('Erro na autenticação:', error);
        router.push('/');
      }
    };

    handleCallback();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-spotify-black">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-spotify-green mx-auto mb-4"></div>
        <p className="text-text-primary text-lg">Autenticando com Spotify...</p>
      </div>
    </div>
  );
}

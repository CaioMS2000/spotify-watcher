'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { spotify } from '@/lib/spotify';

export default function CallbackPage() {
  const router = useRouter();
  const hasCalledAuth = useRef(false);

  useEffect(() => {
    const handleCallback = async () => {
      if (hasCalledAuth.current) return;
      hasCalledAuth.current = true;

      try {
        console.log('Iniciando autenticação...');
        // O SDK automaticamente processa o callback e armazena o token
        await spotify.authenticate();
        console.log('Autenticação concluída com sucesso!');

        // Redireciona para a página principal
        router.push('/');
      } catch (error) {
        console.error('Erro na autenticação:', error);
        // Mesmo com erro, tenta ir para home, talvez já esteja autenticado
        router.push('/');
      }
    };

    handleCallback();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
        <p className="text-white text-lg">Autenticando com Spotify...</p>
      </div>
    </div>
  );
}

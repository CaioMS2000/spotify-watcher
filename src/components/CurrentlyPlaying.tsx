'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

import { spotify } from '@/lib/spotify';

interface Track {
  name: string;
  artists: { name: string }[];
  album: {
    name: string;
    images: { url: string }[];
  };
  duration_ms: number;
}

interface CurrentlyPlayingTrack {
  item: Track | null;
  is_playing: boolean;
  progress_ms: number;
}

export default function CurrentlyPlaying() {
  const [currentTrack, setCurrentTrack] = useState<CurrentlyPlayingTrack | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCurrentTrack = async () => {
      try {
        const track = await spotify.player.getCurrentlyPlayingTrack();
        setCurrentTrack(track as CurrentlyPlayingTrack);
        setError(null);
      } catch (err) {
        console.error('Erro ao buscar música atual:', err);
        setError('Erro ao carregar música');
      } finally {
        setLoading(false);
      }
    };

    // Buscar imediatamente
    fetchCurrentTrack();

    // Atualizar a cada 3 segundos
    const interval = setInterval(fetchCurrentTrack, 3000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-spotify-green"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-error/10 border border-error rounded-lg p-6 text-center">
        <p className="text-error">{error}</p>
      </div>
    );
  }

  if (!currentTrack?.item) {
    return (
      <div className="bg-spotify-gray rounded-lg p-8 text-center">
        <div className="text-6xl mb-4">🎵</div>
        <p className="text-text-secondary text-lg">Nenhuma música tocando no momento</p>
        <p className="text-text-muted text-sm mt-2">
          Abra o Spotify e comece a ouvir algo!
        </p>
      </div>
    );
  }

  const track = currentTrack.item;
  const progress = currentTrack.progress_ms;
  const duration = track.duration_ms;
  const progressPercent = (progress / duration) * 100;

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-spotify-gray rounded-2xl p-8 shadow-2xl">
      <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
        {/* Capa do álbum */}
        <div className="flex-shrink-0">
          <Image
            src={track.album.images[0]?.url}
            alt={track.album.name}
            width={256}
            height={256}
            className="rounded-lg shadow-xl"
            priority
          />
        </div>

        {/* Informações da música */}
        <div className="flex-1 w-full">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className={`w-3 h-3 rounded-full ${currentTrack.is_playing ? 'bg-spotify-green animate-pulse' : 'bg-text-muted'}`}></div>
              <span className="text-spotify-green text-sm font-medium uppercase tracking-wider">
                {currentTrack.is_playing ? 'Tocando agora' : 'Pausado'}
              </span>
            </div>

            <h2 className="text-4xl font-bold text-text-primary mb-3 leading-tight">
              {track.name}
            </h2>

            <p className="text-xl text-text-secondary mb-2">
              {track.artists.map(artist => artist.name).join(', ')}
            </p>

            <p className="text-lg text-text-muted">
              {track.album.name}
            </p>
          </div>

          {/* Barra de progresso */}
          <div className="space-y-2">
            <div className="w-full bg-spotify-light-gray rounded-full h-2 overflow-hidden">
              <div
                className="bg-spotify-green h-full transition-all duration-300 ease-linear"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            <div className="flex justify-between text-sm text-text-secondary">
              <span>{formatTime(progress)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

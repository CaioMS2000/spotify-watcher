import { SpotifyApi } from '@spotify/web-api-ts-sdk';

const clientId = process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID!;
const redirectUri = process.env.NEXT_PUBLIC_REDIRECT_URI!;

const scopes = [
  'user-read-currently-playing',
  'user-read-playback-state',
  'user-read-private',
  'user-read-email',
];

export const spotify = SpotifyApi.withUserAuthorization(
  clientId,
  redirectUri,
  scopes
);

# Spotify Watcher - Configuração

## Pré-requisitos

1. **Conta no Spotify Developer Dashboard**
   - Acesse: https://developer.spotify.com/dashboard
   - Faça login com sua conta Spotify

## Configuração no Spotify Dashboard

### 1. Criar/Editar Application

1. No dashboard, clique em "Create app" ou selecione seu app existente
2. Preencha as informações básicas (nome, descrição)

### 2. Configurar Redirect URIs

Em **Redirect URIs**, adicione:
```
http://127.0.0.1:3000/callback
http://localhost:3000/callback
```

> **Importante**: Clique em "Add" para cada URI e depois em "Save" no final da página

### 3. Obter Credenciais

- Copie o **Client ID** exibido na página do app
- O **Client Secret** não é necessário para o fluxo PKCE

## Configuração Local

### 1. Variáveis de Ambiente

O arquivo `.env.local` já está configurado com:
```env
NEXT_PUBLIC_SPOTIFY_CLIENT_ID=94c2815cb1a44d45b3f5e208e9193d3b
NEXT_PUBLIC_REDIRECT_URI=http://127.0.0.1:3000/callback
```

> **Atenção**: Se você quiser usar suas próprias credenciais, substitua o `NEXT_PUBLIC_SPOTIFY_CLIENT_ID` pelo Client ID do seu app.

### 2. Instalar Dependências

```bash
npm install
```

### 3. Executar o Projeto

```bash
npm run dev
```

### 4. Acessar a Aplicação

Abra o navegador em: http://127.0.0.1:3000

> **Importante**: Use `127.0.0.1:3000` ao invés de `localhost:3000` para corresponder à URI configurada

## Como Usar

1. **Login**: Clique em "Entrar com Spotify"
2. **Autorizar**: Permita o acesso à sua conta Spotify
3. **Ouvir Música**: Abra o Spotify (desktop, mobile ou web) e comece a tocar uma música
4. **Visualizar**: A aplicação mostrará automaticamente a música atual, atualizando a cada 3 segundos

## Funcionalidades

- ✅ Autenticação via OAuth 2.0 (PKCE)
- ✅ Exibição da música atual
- ✅ Informações do artista, álbum e capa
- ✅ Barra de progresso em tempo real
- ✅ Atualização automática a cada 3 segundos
- ✅ Indicador de reprodução/pausa

## Troubleshooting

### Erro de Redirect URI

Se você receber erro de "Invalid redirect URI":
1. Verifique se as URIs estão exatas no dashboard
2. Use `127.0.0.1:3000` ao invés de `localhost:3000`
3. Certifique-se de ter clicado em "Save" no dashboard

### Nenhuma música aparece

1. Verifique se você está com o Spotify aberto e tocando música
2. Certifique-se de que deu as permissões corretas
3. Tente fazer logout e login novamente

### Erro de autenticação

1. Limpe o localStorage do navegador (F12 > Application > Local Storage)
2. Faça logout e login novamente
3. Verifique se o Client ID está correto no `.env.local`

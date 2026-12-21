# VibinParti — Plataforma de Eventos e Participação Social

## Produto

Plataforma social para descoberta geográfica, publicação de eventos, convites, RSVP e gestão de presença, disponível para web e Android.

## Tecnologias

Node.js 24 · JavaScript · SQLite · Leaflet · OpenStreetMap · Nominatim · Playwright · Android WebView · GitHub Actions

## Funcionalidades

- Descoberta de eventos por localização, raio, filtros e área visível no mapa.
- Eventos públicos e privados, com regras de acesso, capacidade e visibilidade do endereço.
- Convites personalizados e RSVP autenticado ou externo.
- Formulários, acompanhantes, aprovação de participantes e lista de espera.
- Perfis, conexões, publicações sociais, comentários e mídia.
- Credenciais individuais e check-in de uso único.

## Engenharia e validação

- Backend e aplicação web em Node.js e JavaScript.
- Persistência SQLite com migrações versionadas.
- Testes automatizados e jornadas Playwright executadas em Windows e Ubuntu via GitHub Actions.
- Build Android e fluxo de RSVP validados em emulador API 36.
- Localização disponível em português, espanhol e inglês.

## Entrega

APK de depuração gerado pelo workflow para homologação Android. O pacote de publicação da Play Store não foi lançado.

[Repositório do produto](https://github.com/joaoacf-dv/vibinparti)

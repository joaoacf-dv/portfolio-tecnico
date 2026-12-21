# VibinParti — Plataforma de Eventos e Participação Social

## Categoria

Engenharia de Software · Produto Digital · Aplicação Web e Android

## Visão geral

VibinParti é uma plataforma de convites, eventos e participação social. O produto conecta descoberta geográfica, organização de encontros, convite de participantes e controle de presença, com suporte a participantes externos sem conta quando permitido pelo anfitrião.

O case documenta a integração do frontend oficial produzido no Google Stitch com uma API funcional e um cliente Android baseado em WebView. Os artefatos originais do Stitch permanecem preservados no repositório do produto.

## Fluxo do produto

`Descobrir eventos → criar encontro → configurar acesso e participação → compartilhar convite → receber RSVP → administrar presença e check-in`

## Recursos consolidados

- Cadastro, autenticação, sessão, perfil, preferências e privacidade.
- Feed social, publicações, mídia, comentários, reações, conexões, denúncias e bloqueios.
- Eventos públicos e privados, convites com limites, RSVP autenticado e externo.
- Questionários, acompanhantes, aprovação do anfitrião, capacidade e lista de espera.
- Controle de visibilidade da localização e liberação do endereço exato.
- Credenciais individuais de entrada e check-in de uso único.
- Explore geográfico com Leaflet, OpenStreetMap e busca explícita por Nominatim.
- Interface com os idiomas português, espanhol e inglês.
- Cliente Android WebView conectado à mesma aplicação web e API.

## Arquitetura e stack

Node.js 24 · JavaScript · SQLite · Leaflet · OpenStreetMap · Nominatim · Playwright · GitHub Actions · Android WebView · Gradle

O servidor Node.js entrega os recursos web e a API na mesma origem. O SQLite usa migrações versionadas, e as regras de autenticação, eventos e participação ficam no backend. O cliente Android carrega a aplicação em uma WebView; o APK de depuração é produzido pelo workflow do GitHub Actions.

O frontend integrado utiliza as telas oficiais do Stitch. A camada de aplicação conecta as interfaces aos fluxos de domínio sem substituir os arquivos-fonte de design. A configuração de produção ainda depende de origem HTTPS e de provedores cartográficos escolhidos para o ambiente real.

## Validação e qualidade

- 19 testes automatizados de Node para API, persistência, mídia e geografia.
- Jornadas de navegador com Playwright para fluxos web e controles.
- GitHub Actions com execução web em Windows e Ubuntu.
- Build Android e teste de fluxo RSVP em emulador API 36.
- Comparações visuais de rotas mobile e desktop com referências Stitch.

A evidência disponível não representa comparação pixel a pixel de todas as telas, idiomas, temas e estados. O teste Android foi executado em emulador; não há homologação em aparelho físico ou publicação na Play Store.

## Estado de operação

O código foi integrado à branch oficial `main` e homologado por CI. O APK disponibilizado pelo workflow é um artefato debug para instalação e teste, dependente de backend acessível; não é um release pronto para distribuição pública.

A operação pública ainda requer domínio e HTTPS, hospedagem, persistência e monitoramento, escolha de provedores de mapas, validação física, assinatura Android e preparação de privacidade, suporte e moderação. Pagamentos permanecem externos e com confirmação manual. Não há processamento financeiro integrado, publicidade ativa ou serviço público hospedado.

## Curadoria técnica

Este case descreve arquitetura e validações em nível de produto, sem expor dados de usuários, credenciais, endereços privados ou configuração de infraestrutura. O repositório público do projeto contém documentação complementar e ressalvas operacionais.

## Resultado técnico

O VibinParti demonstra a integração de um frontend orientado a produto com backend Node.js e persistência SQLite, fluxos sociais e de eventos, busca cartográfica, testes web multiplataforma e empacotamento Android de depuração. O resultado é uma base funcional e rastreável para continuidade da homologação e preparação da operação pública.

[Repositório do VibinParti](https://github.com/joaoacf-dv/vibinparti)

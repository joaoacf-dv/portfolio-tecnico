# VibinParti — Plataforma de Eventos e Participação Social

## Categoria

Produto Digital · Engenharia de Software · Web e Android

## Visão geral

VibinParti é uma plataforma social para descobrir eventos, criar convites e coordenar a participação de convidados. O produto organiza o percurso do anfitrião e do participante, desde a descoberta ou publicação de um encontro até o RSVP e o check-in.

A interface e a direção visual são criação original do autor do produto. Google Stitch foi utilizado como ferramenta de prototipação e construção das telas.

## Fluxo do produto

`Descoberta → criação do evento → configuração de acesso → convite → RSVP → gestão de presença`

## Recursos do produto

- Descoberta de eventos por localização, raio e área visível no mapa.
- Criação de eventos públicos e privados com controles de acesso e endereço.
- Convites com regras de utilização e RSVP autenticado ou externo.
- Formulários personalizados, acompanhantes, aprovação e capacidade.
- Lista de espera com promoção por disponibilidade.
- Perfil, privacidade, conexões e publicações sociais.
- Credenciais individuais e check-in de uso único.
- Experiência web e aplicativo Android para os fluxos principais.

## Experiência cartográfica

O Explore apresenta mapa com ruas, busca por localização, filtros e marcadores de eventos. A camada cartográfica utiliza Leaflet e OpenStreetMap; a busca explícita de locais utiliza Nominatim. Os fluxos de localização, raio, seleção de marcador e consulta pela área visível foram exercitados. A operação pública requer configuração de provedores compatíveis com o volume previsto.

## Qualidade e validação

- 19 testes automatizados para fluxos de API, persistência, mídia e geografia.
- Jornadas de navegador com Playwright em Windows e Ubuntu via GitHub Actions.
- Build Android e fluxo de RSVP verificados em emulador API 36.
- Idiomas disponíveis: português, espanhol e inglês.

## Estado da entrega

A versão funcional está integrada à branch principal e os workflows de homologação foram aprovados. O APK disponível é de depuração, para instalação e teste; ainda não é um release assinado para a Play Store. A hospedagem pública e a operação de produção permanecem etapas posteriores.

## Resultado

O VibinParti reúne descoberta local, convites, gestão de participação e experiência social em um produto web e Android. A entrega estabelece uma base funcional para homologação em dispositivo físico e preparação da operação pública.

[Repositório do produto](https://github.com/joaoacf-dv/vibinparti)

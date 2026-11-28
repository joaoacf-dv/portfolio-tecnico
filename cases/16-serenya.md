# SERENYA — Restaurant Management & Operations Platform

[Português](#português) · [English](#english)

## Português

Engenharia de Software · Arquitetura de Soluções · Integração de Sistemas

Plataforma full-stack que conecta o atendimento, a produção e o caixa do restaurante em um fluxo operacional com persistência transacional.

React · TypeScript · Node.js · PostgreSQL · PowerShell · Playwright

### Visão geral

O Serenya centraliza a gestão do restaurante e acompanha a comanda da mesa ao fechamento. A gerência configura a operação e acompanha os indicadores, enquanto salão, cozinha e caixa usam interfaces próprias sobre os mesmos registros.

### Arquitetura de soluções

O frontend modular em React e TypeScript consome APIs Node.js. O backend aplica regras de negócio e autorização por perfil e usa transações PostgreSQL para preservar a consistência dos registros de pagamento e fechamento.

### Operação integrada

A gerência organiza catálogo, equipe e praças. O garçom abre mesas, registra e envia comandas às praças de produção. A cozinha atualiza o preparo, e o caixa divide contas, registra pagamentos e fecha períodos. Indicadores e relatórios apoiam a conferência, e a conciliação registra divergências entre valores esperados e conferidos.

### Integrações e capacidades complementares

O backend integra emissão fiscal NFC-e e sincronização de pedidos iFood. Os registros históricos documentam emissão em ambiente de homologação fiscal e comunicação com uma loja de teste iFood. No Vellora, os ciclos fiscal e iFood passaram em ensaios isolados com fornecedores simulados. O Print Engine encaminha comandas e comprovantes, inclusive em ESC/POS. O cardápio digital pode ser publicado via HTTPS e acessado por QR Code.

### Distribuição e infraestrutura

A instalação nativa Windows executa a aplicação como serviço persistente. A operação central em Linux coordena a entrega gerenciada. O Control Center administra versões, liberações e licenciamento modular por estabelecimento, com dados e configuração separados por implantação. Backups e procedimentos de restauração apoiam a recuperação.

### Segurança e governança

A aplicação autentica identidades individuais e aplica permissões no backend por perfil. Configurações privadas ficam no ambiente de execução. A comunicação HTTPS protege o tráfego nos canais publicados, e a verificação de assinaturas e hashes protege a integridade dos pacotes de distribuição.

### Engenharia de qualidade

A engenharia inclui testes unitários, testes de integração com PostgreSQL e testes ponta a ponta com Playwright, além de migrações de esquema, validação de contratos de API e empacotamento de releases assinadas. O aceite operacional registrou execução persistente em Windows, impressão em fila virtual e restauração de backup em PostgreSQL separado.

### Vellora — experiência operacional

O Vellora é um restaurante fictício mantido como demonstração permanente. O cenário inclui 48 produtos em oito categorias, 12 colaboradores, 24 mesas e quatro praças de produção. O histórico de 30 dias reúne 908 pagamentos fictícios e R$ 157.949,57 em movimentações simuladas.

O aceite aprovou 26 de 30 controles. Quatro permaneceram bloqueados: simulação fiscal e iFood no ambiente persistente, validação do isolamento do tráfego de saída e acesso em outros dispositivos físicos. A impressão foi validada em fila virtual, e os ensaios externos históricos se restringem a ambientes de teste.

## English

Software Engineering · Solution Architecture · Systems Integration

A full-stack platform that connects restaurant service, kitchen production, and checkout in a single workflow backed by transactional storage.

React · TypeScript · Node.js · PostgreSQL · PowerShell · Playwright

### Overview

Serenya centralizes restaurant management and tracks orders from the table through closing. Managers configure operations and monitor metrics, while waitstaff, kitchen staff, and cashiers use dedicated interfaces backed by shared records.

### Solution architecture

The modular React and TypeScript frontend calls Node.js APIs. The backend enforces business rules and role-based authorization and uses PostgreSQL transactions to keep payment and closing records consistent.

### Integrated operations

Managers configure the catalog, team, and production stations. Waitstaff open tables and send orders to the right stations. Kitchen staff update preparation status, while cashiers split bills, record payments, and close shifts. Metrics and reports support verification, and reconciliation records discrepancies between expected and verified amounts.

### Integrations and supporting capabilities

The backend integrates NFC-e fiscal issuance and iFood order synchronization. Historical records document issuance in a fiscal test environment and communication with an iFood test store. For Vellora, fiscal and iFood workflows passed isolated tests with simulated providers. The Print Engine routes order tickets and receipts, including over ESC/POS. The digital menu can be published over HTTPS and opened via QR code.

### Distribution and infrastructure

The native Windows installation runs the application as a persistent service. Central Linux services coordinate managed delivery. The Control Center manages versions, release assignments, and modular licensing per establishment, with separate data and configuration for each deployment. Backups and restore procedures support recovery.

### Security and governance

The application authenticates individual accounts and enforces role permissions on the backend. Private configuration is kept in the runtime environment. HTTPS protects traffic on published channels, and signature and hash verification protects the integrity of distribution packages.

### Quality engineering

Engineering includes unit tests, PostgreSQL integration tests, and Playwright end-to-end tests, along with schema migrations, API contract validation, and signed release packaging. Operational acceptance recorded persistent execution on Windows, virtual print queue acceptance, and successful backup restoration to a separate PostgreSQL database.

### Vellora — operational showcase

Vellora is a fictional restaurant maintained as a permanent operational showcase. The scenario includes 48 products across eight categories, 12 staff members, 24 tables, and four production stations. Its 30-day history contains 908 fictional payments totaling BRL 157,949.57 in simulated transactions.

Acceptance passed 26 of 30 controls. Four remained blocked: fiscal and iFood simulation in the persistent environment, verification of outbound traffic isolation, and access from additional physical devices. Printing was verified in a virtual queue, and historical external integration checks were limited to test environments.

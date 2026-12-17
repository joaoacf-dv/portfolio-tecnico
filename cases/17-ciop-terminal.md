# CIOP Terminal — Corporate Support Operations

[Português](#português) · [English](#english)

## Português

Aplicação Windows · Suporte técnico · Automação operacional · Distribuição corporativa

Aplicação desktop que reúne acesso às ferramentas operacionais e rotinas de suporte em uma interface única para estações Windows.

Python · Electron · JavaScript · PowerShell · GitHub Actions · MSI

### Contexto e objetivo

O CIOP Terminal consolida funções de suporte técnico e acesso a sistemas utilizados na rotina operacional. A proposta é oferecer uma entrada simples para o usuário, preservando os scripts existentes que executam as ações de suporte.

### Interface e operação

A interface reúne ferramentas e ações de suporte em um painel central. A integração com o ambiente Windows permite obter informações da estação e do usuário, enquanto a autenticação abre o fluxo de acesso dentro do próprio aplicativo.

### Arquitetura

A solução combina uma aplicação desktop em Python com uma interface Electron e uma ponte JavaScript para a comunicação entre a interface e os componentes locais. Scripts PowerShell executam as rotinas de suporte. A interface e a execução foram organizadas em camadas distintas.

### Distribuição e manutenção

O projeto inclui empacotamento Windows e configuração para gerar instalador MSI. O workflow de GitHub Actions automatiza etapas de compilação e validação do pacote. O desenho contempla distribuição gerenciada em estações corporativas por política de grupo.

### Qualidade e governança

O repositório mantém testes automatizados para contratos de execução, política do portal, identificação de rede e atualização da interface. A documentação registra versões e parâmetros de construção. Detalhes de rede, nomes de estações, credenciais e configuração institucional não são expostos neste case.

### Resultado

O CIOP Terminal transforma uma coleção de ferramentas e rotinas em um aplicativo desktop organizado para uso corporativo, com interface central, automação local e um caminho de distribuição instalável.

## English

Windows application · Technical support · Operational automation · Corporate distribution

A desktop application that brings operational tools and support routines together in a single interface for Windows workstations.

Python · Electron · JavaScript · PowerShell · GitHub Actions · MSI

### Context and goal

CIOP Terminal consolidates technical support functions and access to systems used in day-to-day operations. It provides a straightforward entry point for users while preserving the existing scripts that perform support actions.

### Interface and operation

The interface brings tools and support actions into a central dashboard. Windows integration provides workstation and user context, while authentication opens within the application.

### Architecture

The solution combines a Python desktop application with an Electron interface and a JavaScript bridge connecting the interface to local components. PowerShell scripts execute support routines. The interface and execution components are organized in separate layers.

### Distribution and maintenance

The project includes Windows packaging and configuration for producing an MSI installer. A GitHub Actions workflow automates build and package validation steps. The design supports managed deployment to corporate workstations through Group Policy.

### Quality and governance

The repository includes automated tests for execution contracts, portal policy, network identification, and interface updates. Documentation records versions and build settings. Network details, workstation names, credentials, and institutional configuration are excluded from this case.

### Outcome

CIOP Terminal turns a collection of tools and routines into an organized desktop application for corporate use, with a central interface, local automation, and an installable distribution path.

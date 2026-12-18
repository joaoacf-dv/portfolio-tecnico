# CIOP — Monitoramento Operacional

Grafana · Zabbix · HTML Graphics · SVG · JavaScript · Python

## Português

Painel em Grafana que reúne a situação dos equipamentos por setor e distingue uma falha confirmada de uma leitura ausente ou vencida.

### O desafio da operação

Uma equipe de suporte precisa decidir se deve verificar um equipamento ou investigar a coleta. Uma tela fragmentada dificultava essa leitura e exigia rolagem para localizar ocorrências. O projeto reuniu os setores em uma única composição vetorial.

### Da coleta à tela

O Grafana recebe as séries pelo plugin do Zabbix. O código JavaScript associa cada série a um ativo do inventário, avalia o valor e a idade da amostra e atualiza o SVG pelo HTML Graphics. Uma mesma máquina pode aparecer em duas áreas sem duplicar o total de ativos.

Coleta no Zabbix → Séries no Grafana → Vínculo com o inventário → Estado do ativo → Painel SVG

### Como interpretar os estados

- Disponível indica que a amostra atende à regra da métrica monitorada.
- Indisponível identifica uma falha detectada pela métrica e destaca o ativo na lista de ocorrências.
- Desconhecido sinaliza uma leitura ausente, inválida ou vencida. O operador pode abrir os detalhes do ativo para investigar.
- Em um exemplo fictício com dez ativos, oito respondem e dois estão sem dados. A disponibilidade entre os conhecidos é de 100%, mas a coleta cobre 80% do inventário.

### Expansão do inventário

A ferramenta de manutenção lista os dispositivos, valida os vínculos e gera uma prévia do painel. Antes de incluir uma estação, uma câmera ou um servidor, a equipe pode conferir a posição, a consulta e o espaço disponível. O validador recusa uma expansão que ultrapasse a capacidade da tela.

### Validação e reversão

- A composição foi testada em seis dimensões de tela, incluindo uma janela de navegador com altura reduzida e um videowall 4K emulado.
- Em um teste isolado, a inclusão e a remoção de três tipos de equipamento reproduziram a composição inicial.
- O fluxo de atualização preserva uma cópia da revisão anterior e verifica a integridade dos arquivos com SHA-256.

### Resultado

Na homologação, a equipe conseguiu consultar o resumo por setor, localizar uma ocorrência e abrir os detalhes do equipamento na mesma tela. O projeto reaproveitou a coleta existente do Zabbix.

---

## English

A Grafana dashboard that groups devices by area and distinguishes confirmed outages from missing or stale readings.

### The operational challenge

Support staff need to decide whether to check a device or investigate data collection. The previous layout split information across panels and required scrolling to find incidents. A single vector view now brings the areas together.

### From collection to display

Grafana receives time series through its Zabbix plugin. JavaScript maps each series to an inventory entry, checks the value and age of the sample, and updates the SVG through HTML Graphics. A device can appear in two areas and still count once.

Zabbix collection → Grafana series → Inventory mapping → Device status → SVG dashboard

### Reading device status

- Available means the sample meets the rule for the monitored metric.
- Unavailable flags a failure detected by the metric and highlights the device in the incident list.
- Unknown marks missing, invalid or stale data. Operators can open device details to investigate.
- In a fictional ten-device example, eight respond and two have no data. Availability among reporting devices is 100%, while data coverage is 80%.

### Expanding the inventory

The maintenance tool lists devices, validates mappings and generates a dashboard preview. Before adding a workstation, camera or server, the team can check its position, query and available space. The validator rejects layouts that exceed display capacity.

### Validation and rollback

- The layout was tested at six viewport sizes, including a short browser window and an emulated 4K display.
- An isolated test added and removed three device types and reproduced the original layout.
- The update process retains a copy of the previous revision and checks file integrity with SHA-256.

### Outcome

During acceptance testing, operators could review each area, locate an incident and inspect the affected device on one screen. The project reused the existing Zabbix data collection setup.

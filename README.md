# Contador de Pessoas

Aplicativo web instalável (PWA) para estimar entradas e saídas de pessoas ao cruzar uma linha desenhada sobre a imagem da câmera ou de um vídeo.

## Como funciona

- Detecção local de pessoas com YOLOX-Nano e ONNX Runtime Web.
- Inferência no navegador usando WebAssembly.
- Rastreamento leve entre frames e contagem por cruzamento de linha.
- Gravação opcional de clipes, armazenados localmente no IndexedDB.
- Exportação CSV dos eventos da sessão.
- Histórico local das últimas sessões (até 30).

## Usar

1. Abra a aplicação hospedada pelo GitHub Pages em um navegador moderno.
2. Permita o acesso à câmera ou selecione um vídeo.
3. Desenhe uma linha sobre a imagem.
4. Use **Inverter sentido** se entrada e saída estiverem trocadas.
5. Ajuste a sensibilidade se houver falsos positivos ou pessoas não detectadas.
6. Exporte os eventos da sessão em CSV quando necessário.

A sensibilidade é um limiar de confiança do detector, não uma garantia de precisão. O contador é uma estimativa e pode errar em aglomerações, oclusões, baixa iluminação ou movimentos muito rápidos.

## Privacidade e armazenamento

O processamento de vídeo e o armazenamento dos clipes acontecem no dispositivo. O aplicativo não envia os vídeos para um servidor. Os clipes são mantidos no IndexedDB e limitados aos 50 mais recentes. As sessões e eventos atuais ficam no armazenamento local do navegador.

A limpeza dos dados do site pode apagar clipes e histórico. Exporte os dados importantes antes de limpar o armazenamento do navegador.

## Compatibilidade

É necessário um navegador moderno com suporte a WebAssembly, câmera (HTTPS ou localhost), MediaRecorder e IndexedDB. A gravação depende dos formatos suportados pelo navegador; MP4 ou WebM podem ser escolhidos automaticamente.

## Componentes de terceiros

- Modelo YOLOX-Nano, Apache License 2.0: https://github.com/Megvii-BaseDetection/YOLOX
- ONNX Runtime Web, MIT License: https://github.com/microsoft/onnxruntime

## Limitações conhecidas

- O rastreamento é heurístico e não substitui um tracker dedicado (por exemplo, ByteTrack).
- A contagem não é certificada nem adequada, sem validação adicional, para faturamento, segurança ou decisões críticas.
- A precisão deve ser validada com vídeos representativos do local de instalação.

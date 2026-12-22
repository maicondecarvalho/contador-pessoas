# Checklist de validação manual

Executar em desktop e iPhone/Android, usando a versão publicada no GitHub Pages.

## Inicialização e PWA
- [ ] Primeira instalação com conexão estável conclui o carregamento.
- [ ] Reabrir sem conexão funciona após o cache inicial.
- [ ] Atualização para novo service worker substitui o cache anterior.
- [ ] Instalação não falha quando os arquivos grandes do modelo ainda não estão em cache.

## Detecção e contagem
- [ ] Câmera frontal e traseira iniciam e param corretamente.
- [ ] Vídeo local pode ser selecionado e reproduzido.
- [ ] Desenhar e reposicionar a linha funciona em diferentes proporções de vídeo.
- [ ] Uma pessoa atravessando uma vez gera exatamente um evento.
- [ ] Movimento de ida e volta gera uma entrada e uma saída.
- [ ] Pessoas caminhando paralelamente à linha não são contadas.
- [ ] Pessoas próximas, parcialmente ocluídas e grupos são testados.
- [ ] Ajustar a sensibilidade reduz/eleva detecções conforme esperado.
- [ ] Inverter sentido troca entrada e saída.

## Sessões e exportação
- [ ] Contagens atuais persistem após recarregar a página.
- [ ] Nova sessão arquiva os totais da sessão anterior.
- [ ] Histórico mostra as últimas sessões.
- [ ] CSV abre corretamente em Excel/Google Sheets e contém data/hora e tipo.
- [ ] Zerar limpa apenas a sessão atual.
- [ ] Histórico persiste após reiniciar o navegador.

## Clipes
- [ ] Gravação pode ser desligada sem interromper a contagem.
- [ ] Clipes podem ser reproduzidos, salvos e apagados.
- [ ] Limite de 50 clipes é respeitado.
- [ ] Desligar câmera durante gravação não deixa a interface travada.
- [ ] Armazenamento cheio apresenta uma mensagem compreensível.

## Desempenho
- [ ] Medir FPS e uso de CPU em aparelhos modestos.
- [ ] Confirmar que a interface continua responsiva durante a inferência.
- [ ] Testar sessões contínuas de pelo menos 30 minutos.
- [ ] Comparar contagem automática com uma contagem manual de referência.

## Critério de aceite
Antes de uso operacional, testar no ambiente real e medir falsos positivos, falsos negativos e erro total em várias sessões. Não considerar o contador validado apenas porque a interface funciona.

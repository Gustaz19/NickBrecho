# Revisão da loja

## Identidade visual e imagens

- Logo reconstruído a partir da referência com edição por IA, em PNG transparente de maior resolução. A identidade visual foi preservada, com pequenas diferenças no desenho e na escrita em relação ao recorte original.
- Fotos promocionais do cabideiro e dos tênis refeitas por IA a partir da referência, usadas somente na apresentação da página inicial. Versões JPEG otimizadas mantêm o carregamento mais leve. As versões originais permanecem no projeto.
- Fotos cadastradas pelo Drive preservam o conteúdo do arquivo original. O site usa a imagem disponibilizada pelo Drive, com carregamento adiado, enquadramento sem cortes e uma indicação quando a foto não está disponível. A resolução do arquivo enviado continua sendo o limite da qualidade dessas fotos.
- Logo atualizado na abertura, cabeçalho e rodapé.

## Administração

- Catálogo em cartões com busca, filtros por categoria e ordenação.
- Resumo de quantidade de peças, categorias e soma dos preços. Esses valores representam o catálogo, sem dados de vendas ou receita.
- Formulário dividido em informações, descrição e foto, com prévia do produto.
- Preços aceitam tanto `49,90` quanto `5.000,00`.
- Confirmação de remoção com navegação por teclado e retorno de foco.
- Interface adaptada para celular, tablet e desktop.

## Verificação

Os testes em `tests/` cobrem validações do painel, sessões, mensagem do WhatsApp, endereço/ViaCEP, URLs de imagens e lógica da API com serviços Google simulados.

No navegador foram verificados o login real do administrador, carregamento do logo e foto do Drive, busca, edição sem salvar, prévia do preço, abertura e cancelamento da remoção e larguras móveis e desktop. Os produtos da planilha foram preservados e nenhuma mensagem de pedido foi enviada.

A API publicada respondeu com `apiVersion: 2` e suporte a cadastro e favoritos por conta. Esta revisão visual não requer uma nova versão do Apps Script.

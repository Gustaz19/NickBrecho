# Configuração do Google Sheets

O projeto está preparado para conectar, mas precisa de uma implantação na sua conta Google. Sem URL, continua em modo local.

1. Crie uma planilha no Google Sheets. Abra **Extensões → Apps Script**.
2. Copie todo o arquivo `code.gs` deste projeto para o editor do Apps Script e salve.
3. O administrador inicial já está definido no `code.gs` com o e-mail nickbrecho01@gmail.com e o hash da senha informada pelo proprietário. Não é necessário preencher Propriedades manualmente na primeira execução. Para usar outras credenciais, defina `ADMIN_EMAIL` e `ADMIN_PASSWORD` em **Configurações do projeto → Propriedades do script** antes de executar `configurar`. Para uma conta de teste, adicione também `TEST_EMAIL` e `TEST_PASSWORD`. As senhas do modo local não são criadas automaticamente no Google.
4. Selecione a função `configurar` no editor e execute. Autorize o acesso à sua planilha. Essa função cria as abas **Produtos** e **Textos**, guarda o identificador da planilha e substitui as senhas por hashes com salt. A planilha começa sem produtos. Você poderá cadastrá-los pelo painel.
5. Clique em **Implantar → Nova implantação → Aplicativo da Web**. Selecione **Executar como você** e acesso **Qualquer pessoa**, para que a loja possa consultar os produtos sem login Google. A API exige sessão de administrador para alterar os dados. A planilha não precisa ser compartilhada publicamente. Se sua organização restringir acesso público, essa configuração dependerá do administrador Google Workspace.
6. Copie a URL da implantação terminada em `/exec`.
7. No site, entre em **Perfil → Google Sheets**, cole a URL e clique em **Conectar**. Entre com o e-mail e a senha que você configurou nas Propriedades do script.

O endereço salvo no painel vale para este navegador. Para que uma versão hospedada se conecte automaticamente em todos os dispositivos, copie `.env.example` para `.env`, preencha `VITE_APPS_SCRIPT_URL` com a URL `/exec` e recompile com `npm run build`. No ambiente de desenvolvimento, reinicie o Vite após alterar `.env`. A URL é pública, não coloque senhas nesse arquivo.

## Produtos

Para habilitar até 5 fotos por produto, substitua o código do Apps Script pelo `code.gs` atualizado, execute `configurar` e publique uma nova versão da implantação existente. A configuração acrescenta a coluna `imageUrls` sem apagar os produtos. O painel salva nessa coluna uma lista JSON com os links das fotos e mantém a primeira em `imageUrl` como capa. Produtos antigos com uma única foto continuam funcionando. No modo local, selecione até 5 arquivos; no modo conectado, use o botão **Adicionar foto** para informar até 5 links. Ao abrir o produto, navegue pelas setas, pelos indicadores, pelas teclas de direção ou deslize no celular.


A aba Produtos tem as colunas `id`, `name`, `category`, `type`, `price`, `size`, `tag`, `subtitle`, `description`, `image`, `imageUrl`, `imageUrls`. Mantenha os cabeçalhos e sua ordem. Preços devem ser valores numéricos. O painel cadastra e atualiza os campos automaticamente. Não altere o identificador de uma peça existente.

No modo conectado, as fotos aceitam links HTTPS públicos diretos e links compartilhados do Google Drive no formato `https://drive.google.com/file/d/ID/view`. Cole o link no campo URL da foto ou na coluna imageUrl. O site extrai o identificador e usa a miniatura do Drive automaticamente no catálogo, detalhes, sacola e painel. O arquivo deve ser uma imagem e estar disponível para qualquer pessoa com o link. O endereço original é mantido na planilha. Uploads locais em base64 continuam disponíveis apenas no modo local. Quando não há URL, o site usa uma das fotos da referência.

## Tamanhos e escolha do cliente

No cadastro, marque vários tamanhos (PP, P, M, G etc.) ou informe numerações e tamanhos personalizados separados por vírgula, como `36, 37, 38`. A coluna `size` continua sendo usada, agora com a lista de tamanhos. Produtos antigos com um único tamanho continuam funcionando. O cliente escolhe um tamanho na página do produto antes de adicionar à sacola. O mesmo produto em tamanhos diferentes aparece em linhas separadas, e o pedido no WhatsApp informa somente o tamanho escolhido em cada linha. A finalização verifica se cada tamanho ainda está disponível no catálogo carregado. Atualize a implantação do Apps Script para aplicar a validação de tamanhos no servidor.

## Textos

A aba Textos usa as colunas `chave` e `valor`. As chaves são `announcement`, `title`, `titleAccent`, `heroDescription`, `featuredTitle`, `purposeTitle` e `purposeDescription`. Você pode editar os valores diretamente na planilha ou pelo painel de administrador em **Editar textos do site**. Não renomeie as chaves. Depois de editar a planilha, use **Atualizar dados** no site ou recarregue a página.

## Sessões e erros

### Favoritos e pedidos pelo WhatsApp

Após substituir `code.gs`, execute `configurar` e publique uma nova versão da implantação existente. A aba **Favoritos** será criada com as colunas `email`, `productId`, `createdAt`. O site consulta e altera os favoritos usando o token de sessão. O servidor obtém o e-mail da sessão e ignora qualquer e-mail enviado pelo navegador. Adições e remoções são idempotentes e ficam salvas entre acessos. Peças removidas do catálogo deixam de aparecer nos favoritos. Os favoritos antigos do modo visitante não são importados automaticamente.

Para finalizar, o cliente entra na conta, abre a sacola, preenche nome, telefone e opção de recebimento e revisa a mensagem. O WhatsApp abre para **5511914981491** com o pedido preenchido. O cliente ainda precisa tocar em enviar no WhatsApp. A aplicação não confirma envio, pagamento ou reserva e mantém a sacola. Produtos, quantidades, valores, dados do cliente e entrega estão na mensagem. O frete não está incluído no subtotal e será combinado com a loja, assim como o pagamento. Nenhum dado de cartão é solicitado. O pedido não é armazenado na planilha nesta versão.

### Cadastro de clientes

Atualize o código publicado com a versão atual de `code.gs`, execute `configurar` novamente e atualize a implantação para uma nova versão. A função cria a aba **Usuarios** sem apagar Produtos, Textos ou contas existentes. Essa aba contém `id`, `name`, `email`, `passwordHash`, `salt`, `role` e `createdAt`. Mantenha a planilha privada e não altere os cabeçalhos.

O cliente acessa **Perfil → Criar minha conta**, informa nome, e-mail, senha de pelo menos 8 caracteres e confirmação. Após o cadastro, entra com suas credenciais. O script grava o perfil `customer` independentemente de qualquer perfil enviado pelo navegador e impede duplicidade de e-mail, incluindo o e-mail do administrador. Senhas são armazenadas como hash com salt. A API pública do catálogo não retorna os dados dos clientes. Cadastros não criam permissões de administração. Não há verificação de e-mail, recuperação de senha ou processamento de pagamentos nesta versão.

O login não é restaurado após atualizar a página por padrão. Na tela de entrada, o cliente pode marcar **Manter conectado** para guardar o token neste navegador, sem salvar a senha. Sair da conta remove essa preferência e o token. As sessões expiram em até seis horas e podem terminar antes se o cache do Apps Script for limpo. Entre novamente se aparecer sessão expirada. As permissões de gravação são verificadas no Apps Script. Os acessos locais de demonstração não funcionam na API.

Se houver erro, confira se executou `configurar`, se publicou uma implantação acessível para qualquer pessoa e se copiou a URL `/exec`. Depois de mudar o código do Apps Script, atualize a implantação para uma nova versão. A aplicação exibe o erro e mantém o formulário para nova tentativa. Em caso de timeout durante uma gravação, atualize o catálogo antes de repetir, pois a operação pode ter sido concluída no Google.

As alterações da planilha são carregadas na abertura da página e pelo botão Atualizar dados. Não há sincronização em tempo real.

Referências oficiais — https://developers.google.com/apps-script/guides/web e https://developers.google.com/apps-script/guides/content

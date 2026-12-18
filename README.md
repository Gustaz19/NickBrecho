# Nick Brechó

Interface responsiva em React e JavaScript, construída a partir da referência fornecida. A integração com Google Sheets está em `code.gs`. Siga o guia `CONFIGURAR-GOOGLE-SHEETS.md` para publicar o script e obter a URL /exec. Configure a URL no painel em Perfil → Google Sheets ou em VITE_APPS_SCRIPT_URL antes de compilar.

## Executar

```sh
npm install
npm run dev -- --port 5174
```

Abra http://localhost:5174.

## Compilar

```sh
npm run build
```

Inclui boas-vindas, catálogo, busca, filtros, ordenação, detalhes de produto, favoritos locais e sacola com controle de quantidade. Layouts para celular, tablet e desktop. Não há integração de pagamentos ou servidor de pedidos. Fotos e logotipo foram recortados da imagem de referência e herdam sua resolução. As fontes usam Google Fonts, com fontes alternativas locais. No modo conectado, produtos e textos são salvos na planilha e as sessões e permissões de gravação são verificadas pelo Apps Script. A conexão real depende da implantação na sua conta Google. As fotos nesse modo usam links HTTPS públicos.

## Acessos de demonstração

Entre por Perfil ou pelo ícone Minha conta. Administrador: admin@nickbrecho.com / Admin@123. Cliente: teste@nickbrecho.com / Teste@123.

O administrador pode cadastrar com foto, editar e remover produtos. No modo local, os produtos ficam no localStorage e a sessão no sessionStorage. A autenticação local é simulada no frontend. As credenciais acima funcionam somente nesse modo. Configure as contas remotas nas Propriedades do script conforme o guia. O painel também permite editar os textos principais da loja.

Validados no navegador: login local, criação de produto, persistência após recarga, remoção com confirmação e editor de textos. Execute `node tests/apps-script.cjs` para verificar a API com serviços Google simulados. Esses testes não substituem uma verificação da implantação real e das permissões Google. Compilação de produção aprovada.

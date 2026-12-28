/* Cole no Apps Script vinculado à sua planilha. Execute configurar uma vez.
 * O administrador inicial já está configurado. Execute configurar para inicializar.
 * Para trocar a senha depois, defina ADMIN_PASSWORD nas Propriedades e execute configurar.
 * Opcionalmente defina TEST_EMAIL e TEST_PASSWORD para habilitar um cliente de teste.
 * Implante como aplicativo da Web, executando como você, com acesso para qualquer pessoa.
 */
const COLUNAS = ['id','name','category','type','price','size','tag','subtitle','description','image','imageUrl','imageUrls'];
const COLUNAS_USUARIOS = ['id','name','email','passwordHash','salt','role','createdAt'];
const TEXTOS = {announcement:'Uma nova história para cada peça. Uma escolha melhor para o planeta.',title:'Vista estilo,',titleAccent:'faça o bem!',heroDescription:'Peças cheias de história para criar a sua. Compre, venda e reuse com propósito.',featuredTitle:'Destaques da semana',purposeTitle:'Moda com propósito. Estilo com afeto.',purposeDescription:'Quando uma peça ganha uma nova casa, uma nova história começa.'};
function configurar() {
  const props=PropertiesService.getScriptProperties();
  if(!props.getProperty('ADMIN_EMAIL'))props.setProperty('ADMIN_EMAIL','nickbrecho01@gmail.com');
  if(!props.getProperty('ADMIN_HASH')&&!props.getProperty('ADMIN_PASSWORD')){
    props.setProperty('ADMIN_SALT',"a8ddffa2-2660-4a74-b80c-5c3d615fb262");
    props.setProperty('ADMIN_HASH',"2g93Ykiamdyaz+EPAOANj9AlurBweBxRmig1F5V8HHg=");
  }
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  if(!ss)throw new Error('Abra o Apps Script pelo menu Extensões da sua planilha.');
  props.setProperty('SPREADSHEET_ID',ss.getId());
  usuarios_();
  favoritosSheet_();
  let products=ss.getSheetByName('Produtos');if(!products){products=ss.insertSheet('Produtos');products.appendRow(COLUNAS);products.setFrozenRows(1);}else if(!products.getDataRange().getValues()[0]?.[COLUNAS.length-1]){products.getRange(1,COLUNAS.length,1,1).setValues([['imageUrls']]);}
  let texts=ss.getSheetByName('Textos');if(!texts){texts=ss.insertSheet('Textos');texts.appendRow(['chave','valor']);Object.keys(TEXTOS).forEach(k=>texts.appendRow([k,TEXTOS[k]]));texts.setFrozenRows(1);}
  ['ADMIN','TEST'].forEach(prefix=>{const password=props.getProperty(prefix+'_PASSWORD');if(password){const salt=Utilities.getUuid();props.setProperty(prefix+'_SALT',salt);props.setProperty(prefix+'_HASH',hash_(salt+password));props.deleteProperty(prefix+'_PASSWORD');}});
}
function hash_(value){return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,value,Utilities.Charset.UTF_8));}
function sheet_(name){const id=PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');if(!id)throw new Error('Execute configurar no editor do Apps Script.');return SpreadsheetApp.openById(id).getSheetByName(name);}
// O cadastro cria a aba automaticamente em planilhas já vinculadas.
// Chamado pela configuração ou dentro do bloqueio exclusivo do cadastro.
function usuarios_(){
  const props=PropertiesService.getScriptProperties(),id=props.getProperty('SPREADSHEET_ID');
  if(!id)throw new Error('O cadastro ainda não foi ativado. Execute configurar no editor do Apps Script.');
  const ss=SpreadsheetApp.openById(id);let sheet=ss.getSheetByName('Usuarios');
  if(!sheet)sheet=ss.insertSheet('Usuarios');
  const rows=sheet.getDataRange().getValues();
  if(!rows.length||rows.every(row=>row.every(cell=>cell===''))){sheet.appendRow(COLUNAS_USUARIOS);sheet.setFrozenRows(1);}
  else if(COLUNAS_USUARIOS.some((key,i)=>String(rows[0][i]||'').trim()!==key))throw new Error('Os cabeçalhos da aba Usuarios foram alterados. Restaure id, name, email, passwordHash, salt, role, createdAt nessa ordem.');
  return sheet;
}
function json_(data){return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);}
function products_(){const rows=sheet_('Produtos').getDataRange().getValues();return rows.slice(1).filter(r=>r[0]).map(r=>{const p={};COLUNAS.forEach((key,i)=>p[key]=key==='price'?Number(r[i]):String(r[i]??''));p.imageUrls=photoUrls_(p);return p;});}
function texts_(){return sheet_('Textos').getDataRange().getValues().slice(1).reduce((a,r)=>{if(Object.prototype.hasOwnProperty.call(TEXTOS,r[0]))a[r[0]]=String(r[1]);return a;},{...TEXTOS});}
function doGet(){try{return json_({ok:true,apiVersion:2,capabilities:['customerRegistration','accountFavorites','productGallery'],products:products_(),texts:texts_()});}catch(e){return json_({ok:false,error:e.message});}}
function login_(data){
  const props=PropertiesService.getScriptProperties(),cache=CacheService.getScriptCache();
  const email=String(data.email||'').trim().toLowerCase(),key='attempt:'+hash_(email),attempts=Number(cache.get(key)||0);
  if(attempts>=10)throw new Error('Muitas tentativas. Aguarde 15 minutos.');
  const prefix=['ADMIN','TEST'].find(p=>props.getProperty(p+'_EMAIL')?.toLowerCase()===email&&props.getProperty(p+'_HASH')&&hash_(props.getProperty(p+'_SALT')+String(data.password||''))===props.getProperty(p+'_HASH'));
  const customer=!prefix?sheet_('Usuarios')?.getDataRange().getValues().slice(1).find(r=>String(r[2]).toLowerCase()===email):null;
  const validCustomer=customer&&hash_(String(customer[4])+String(data.password||''))===customer[3];
  if(!prefix&&!validCustomer){cache.put(key,String(attempts+1),900);throw new Error('E-mail ou senha incorretos.');}
  cache.remove(key);const token=Utilities.getUuid()+Utilities.getUuid(),user={email,name:prefix?(prefix==='ADMIN'?'Administrador':'Cliente de teste'):String(customer[1]),role:prefix==='ADMIN'?'admin':'customer'};
  cache.put('session:'+token,JSON.stringify(user),21600);return {user:{...user,token}};
}
function register_(data){
  const name=String(data.name||'').trim(),email=String(data.email||'').trim().toLowerCase(),password=String(data.password||'');
  if(name.length<2||name.length>100)throw new Error('Informe seu nome com 2 a 100 caracteres.');
  if(email.length>254||/^[=+@-]/.test(email)||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new Error('Informe um e-mail válido.');
  if(password.length<8||password.length>128)throw new Error('A senha deve ter entre 8 e 128 caracteres.');
  const lock=LockService.getScriptLock();lock.waitLock(20000);
  try{const sheet=usuarios_();
    const props=PropertiesService.getScriptProperties();
    const reserved=['ADMIN','TEST'].some(p=>String(props.getProperty(p+'_EMAIL')||'').toLowerCase()===email);
    if(reserved||sheet.getDataRange().getValues().slice(1).some(r=>String(r[2]).trim().toLowerCase()===email))throw new Error('Não foi possível cadastrar esse e-mail. Se você já tem uma conta, entre por ela.');
    const salt=Utilities.getUuid(),id=Utilities.getUuid();
    sheet.appendRow([id,text_(name,100),email,hash_(salt+password),salt,'customer',new Date().toISOString()]);
    return {registered:true,message:'Cadastro realizado. Entre com seu e-mail e senha.'};
  }finally{lock.releaseLock();}
}
function admin_(token){const user=session_(token);if(user.role!=='admin')throw new Error('Acesso restrito à administração da loja.');return user;}
function session_(token){const raw=CacheService.getScriptCache().get('session:'+String(token||''));if(!raw)throw new Error('Sua sessão expirou. Entre novamente na sua conta.');return JSON.parse(raw);}
function favoritosSheet_(){const id=PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');if(!id)throw new Error('Execute configurar no editor do Apps Script.');const ss=SpreadsheetApp.openById(id);let sheet=ss.getSheetByName('Favoritos');if(!sheet){sheet=ss.insertSheet('Favoritos');sheet.appendRow(['email','productId','createdAt']);sheet.setFrozenRows(1);}return sheet;}
function favoritos_(data){
  const user=session_(data.token),lock=LockService.getScriptLock();lock.waitLock(20000);
  try{const sheet=favoritosSheet_(),rows=sheet.getDataRange().getValues();
    if(data.action==='setFavorite'){
      const id=String(data.productId||'');if(!id||typeof data.favorite!=='boolean')throw new Error('Favorito inválido.');
      if(data.favorite&&!products_().some(p=>p.id===id))throw new Error('Esta peça não está mais disponível.');
      const matches=rows.map((r,i)=>i>0&&String(r[0])===user.email&&String(r[1])===id?i+1:0).filter(Boolean);
      if(data.favorite&&!matches.length)sheet.appendRow([user.email,id,new Date().toISOString()]);
      if(!data.favorite)matches.reverse().forEach(row=>sheet.deleteRow(row));
    }
    const available=new Set(products_().map(p=>p.id));
    return {favorites:[...new Set(sheet.getDataRange().getValues().slice(1).filter(r=>String(r[0])===user.email&&available.has(String(r[1]))).map(r=>String(r[1])))]};
  }finally{lock.releaseLock();}
}
function text_(value,max){const s=String(value??'').trim();if(s.length>max)throw new Error('Texto maior que o permitido.');return /^[=+@-]/.test(s)?"'"+s:s;}
function photoUrls_(data){let urls=data.imageUrls;if(typeof urls==='string'&&urls){try{urls=JSON.parse(urls)}catch{throw new Error('Lista de fotos inválida.');}}if(urls!=null&&urls!==''&&!Array.isArray(urls))throw new Error('Lista de fotos inválida.');if(Array.isArray(urls)&&urls.some(url=>typeof url!=='string'))throw new Error('Link de foto inválido.');const photos=Array.isArray(urls)?urls.map(url=>url.trim()).filter(Boolean):[];return photos.length?photos:(data.imageUrl?[String(data.imageUrl).trim()]:[]);}
function validate_(data){const p={};COLUNAS.filter(k=>k!=='imageUrls').forEach(k=>p[k]=text_(data[k],k==='description'?2000: k==='imageUrl'?2000:180));p.id=text_(data.id||Utilities.getUuid(),100);p.price=Number(data.price);const sizes=[...new Set(String(data.size||'').split(/[,;|/]/).map(size=>size.trim()).filter(Boolean))];if(!sizes.length||sizes.some(size=>size.length>20)||sizes.join(', ').length>180)throw new Error('Escolha tamanhos válidos, separados por vírgula, com até 20 caracteres cada.');p.size=text_(sizes.join(', '),180);if(!p.name||!p.type||!p.size||!p.description||!Number.isFinite(p.price)||p.price<=0)throw new Error('Preencha nome, tipo, tamanho, descrição e preço válido.');if(!['Feminino','Masculino','Infantil','Calçados','Acessórios'].includes(p.category))throw new Error('Categoria inválida.');const photos=photoUrls_(data);if(photos.length>5)throw new Error('Adicione no máximo 5 fotos por produto.');if(photos.some(url=>url.length>2000||!/^https:\/\//i.test(url)))throw new Error('No Google Sheets, informe links HTTPS públicos com até 2000 caracteres para as fotos.');p.imageUrl=photos[0]||'';p.imageUrls=JSON.stringify(photos);if(!['clothes','shoes','denim','blouse'].includes(p.image))p.image='clothes';return p;}
function doPost(e){let lock;try{
  const data=JSON.parse(e.postData.contents||'{}');if(data.action==='login')return json_({ok:true,...login_(data)});
  if(data.action==='register')return json_({ok:true,...register_(data)});
  if(data.action==='getFavorites'||data.action==='setFavorite')return json_({ok:true,...favoritos_(data)});
  if(data.action==='logout'){CacheService.getScriptCache().remove('session:'+String(data.token||''));return json_({ok:true});}
  // Somente estas três ações exigem administrador. Clientes usam session_ nos favoritos.
  if(!['saveProduct','deleteProduct','saveTexts'].includes(data.action))throw new Error('Ação não disponível nesta versão da loja.');
  admin_(data.token);lock=LockService.getScriptLock();lock.waitLock(20000);
  if(data.action==='saveProduct'){const p=validate_(data.product||{}),sheet=sheet_('Produtos'),rows=sheet.getDataRange().getValues(),index=rows.findIndex((r,i)=>i>0&&String(r[0])===p.id),values=COLUNAS.map(k=>p[k]);if(index>0)sheet.getRange(index+1,1,1,COLUNAS.length).setValues([values]);else sheet.appendRow(values);return json_({ok:true,products:products_()});}
  if(data.action==='deleteProduct'){const sheet=sheet_('Produtos'),rows=sheet.getDataRange().getValues(),index=rows.findIndex((r,i)=>i>0&&String(r[0])===String(data.id));if(index<1)throw new Error('Produto não encontrado. Atualize o catálogo.');sheet.deleteRow(index+1);return json_({ok:true,products:products_()});}
  if(data.action==='saveTexts'){const sheet=sheet_('Textos');Object.keys(TEXTOS).forEach(key=>{if(typeof data.texts?.[key]!=='string')throw new Error('Textos incompletos.');});Object.keys(TEXTOS).forEach((key,i)=>sheet.getRange(i+2,1,1,2).setValues([[key,text_(data.texts[key],2000)]]));return json_({ok:true,texts:texts_()});}
  throw new Error('Ação inválida.');
}catch(e){return json_({ok:false,error:e.message});}finally{if(lock)lock.releaseLock();}}

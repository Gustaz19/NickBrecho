import assert from 'node:assert/strict';
import {buildOrder} from '../src/order.js';
const user={name:'Ana',email:'ana@example.com'},products=[{id:'p1',name:'Blusa Rosa',category:'Feminino',type:'Blusa',size:'M',price:49.9},{id:'p2',name:'Tênis',category:'Calçados',type:'Tênis',size:'37',price:79.9}],cart=[{id:'p1',qty:2,price:1},{id:'p2',qty:1}],details={name:'Ana Silva',phone:'(11) 99999-9999',delivery:'Entrega',address:'Rua A, 12, Centro, São Paulo/SP, CEP 01000-000',notes:'Entregar à tarde.'};
const order=buildOrder(cart,products,user,details,'NB-TESTE',new Date('2026-12-18T15:00:00Z'));
assert.equal(order.subtotal,17970);assert.equal(order.count,3);const url=new URL(order.url);assert.equal(url.hostname,'wa.me');assert.equal(url.pathname,'/5511914981491');assert.equal(url.searchParams.get('text'),order.text);
for(const content of ['Ana Silva','ana@example.com','Blusa Rosa','Tênis','Quantidade: 2','R$ 179,70','Rua A','Frete: a combinar','NB-TESTE'])assert.ok(order.text.includes(content),content);
assert.ok(!order.text.includes('Código:'));assert.ok(!order.text.includes('PAGAMENTO'));assert.ok(!order.text.includes('*'));assert.ok(!order.text.includes('Olá!'));
const sample=buildOrder([{id:'p1',qty:1}],[{...products[0],price:5000}],user,{...details,delivery:'Retirada'},'NB-0A8075F2',new Date('2026-12-18T16:37:10Z'));
assert.equal(sample.text,`NICK BRECHÓ · NOVO PEDIDO
Referência: NB-0A8075F2
Data: 18/12/2026, 13:37:10

DADOS DO CLIENTE
Nome: Ana Silva
E-mail: ana@example.com
Telefone: 11999999999

PEÇAS SELECIONADAS
1. Blusa Rosa
Categoria: Feminino · Tipo: Blusa
Tamanho: M · Quantidade: 1
Valor unitário: R$ 5.000,00
Subtotal: R$ 5.000,00

RESUMO DO PEDIDO
Quantidade de peças: 1
Subtotal dos produtos: R$ 5.000,00
Frete: a combinar, não incluído no subtotal

RECEBIMENTO
Opção: Retirada
Local e horário de retirada: a combinar com a loja`);
assert.throws(()=>buildOrder(cart,products,null,details,'X'));
assert.throws(()=>buildOrder(cart,[],user,details,'X'));
assert.throws(()=>buildOrder(cart,products,user,{...details,address:''},'X'));
assert.throws(()=>buildOrder(cart,products,user,{...details,phone:'123'},'X'));
assert.ok(!buildOrder(cart,products,user,{...details,delivery:'Retirada'},'X').text.includes('Rua A'));
const variants=[{...products[0],size:'P, M, G'}];
const variantOrder=buildOrder([{id:'p1',selectedSize:'P',qty:2},{id:'p1',selectedSize:'G',qty:1}],variants,user,details,'VARIANTES');
assert.equal(variantOrder.count,3);assert.equal(variantOrder.subtotal,14970);
assert.ok(variantOrder.text.includes('Tamanho: P · Quantidade: 2'));
assert.ok(variantOrder.text.includes('Tamanho: G · Quantidade: 1'));
assert.ok(!variantOrder.text.includes('Tamanho: P, M, G'));
assert.throws(()=>buildOrder([{id:'p1',qty:1}],variants,user,details,'X'),/Escolha o tamanho/);
assert.throws(()=>buildOrder([{id:'p1',selectedSize:'GG',qty:1}],variants,user,details,'X'),/não está mais disponível/);
assert.throws(()=>buildOrder([{id:'p1',selectedSize:'P',qty:1}],[{...products[0],size:'M, G'}],user,details,'X'),/não está mais disponível/);
console.log('Pedido WhatsApp — destinatário, formatação, valores atuais, quantidades, dados, entrega, retirada e validações aprovados. Nenhuma mensagem enviada.');

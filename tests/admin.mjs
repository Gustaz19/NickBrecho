import assert from 'node:assert/strict';
import {parsePrice,validateProduct} from '../src/admin-utils.js';
assert.equal(parsePrice('5.000,00'),5000);assert.equal(parsePrice('R$ 49,90'),49.9);assert.equal(parsePrice('49.90'),49.9);assert.ok(Number.isNaN(parsePrice('')));assert.ok(Number.isNaN(parsePrice('abc')));
const product={name:'Blusa',type:'Blusas',size:'M',price:'49,90',description:'Blusa em bom estado.',imageUrl:'https://drive.google.com/file/d/id/view'};
assert.equal(validateProduct(product),'');assert.ok(validateProduct({...product,price:'-1'}));assert.ok(validateProduct({...product,name:''}));assert.ok(validateProduct({...product,imageUrl:'javascript:alert(1)'}));
assert.ok(validateProduct({...product,imageUrl:'data:image/png;base64,AAA'}));assert.equal(validateProduct({...product,imageUrl:'data:image/png;base64,AAA'},{local:true}),'');
console.log('Painel — preços brasileiros, campos obrigatórios, URLs de imagem e upload local aprovados.');

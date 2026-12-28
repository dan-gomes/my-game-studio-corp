/* textos que não têm cara de frase: palavras soltas que caem dentro de uma frase montada, achadas pelo caminho que fazem no código */
const{texto}=require('./extrai.js');const temL=s=>/[A-Za-zÀ-ÿ]/.test(s);
function curtos(src,ast){const V_=new Map;
 const add=n=>{if(typeof n.value==='string'&&temL(n.value)&&!texto(n.value))V_.set(n.start,n)};
 const fl=n=>{if(!n)return;if(n.type==='Literal')add(n);else if(n.type==='ConditionalExpression'){fl(n.consequent);fl(n.alternate)}else if(n.type==='LogicalExpression'||n.type==='BinaryExpression'&&n.operator==='+'){fl(n.left);fl(n.right)}else if(n.type==='SequenceExpression')fl(n.expressions.at(-1));
  else if(n.type==='MemberExpression'&&n.computed&&n.object.type==='ArrayExpression')n.object.elements.forEach(fl);else if(n.type==='MemberExpression'&&n.computed&&n.object.type==='ObjectExpression')n.object.properties.forEach(p=>fl(p.value));else if(n.type==='CallExpression'&&n.callee.type==='MemberExpression'&&n.callee.object.type==='ArrayExpression')n.callee.object.elements.forEach(fl)};
 const V=n=>{if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(V);
  if(n.type==='TemplateLiteral'){let tag=0;n.quasis.forEach((q,i)=>{const r=q.value.raw;for(let j=0;j<r.length;j++){if(!tag&&r[j]==='<'&&/[a-zA-Z\/!]/.test(r[j+1]||(n.expressions[i]?'a':'')))tag=1;else if(tag&&r[j]==='>'&&r[j-1]!=='=')tag=0}const e=n.expressions[i];if(e&&(!tag||/(aria-label|title|placeholder|alt)="[^"]*$/.test(r)))fl(e)})}
  if(n.type==='CallExpression'&&n.callee.type==='Identifier'&&['plS','anosT'].includes(n.callee.name))n.arguments.forEach(fl);
  if(n.type==='AssignmentExpression'&&n.left.type==='MemberExpression'&&/textContent|innerHTML|placeholder|title/.test(n.left.property.name||''))fl(n.right);
  if(n.type==='BinaryExpression'&&n.operator==='+')fl(n);
  if(n.type==='CallExpression'&&n.callee.type==='Identifier'&&n.callee.name==='tri')n.arguments[0]?.elements?.forEach(e=>e?.elements&&fl(e.elements[1]));
  if(n.type==='CallExpression'&&n.callee.type==='MemberExpression'&&n.callee.property.name==='replace')fl(n.arguments[1]);
  for(const c in n)if(c!=='type'&&n[c]&&typeof n[c]==='object')V(n[c])};V(ast);return V_}
/* números, listas e outras regras que valem para o jogo todo */
function gerais(src,ast,li){const o=[];const V=n=>{if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(V);
  if(n.type==='CallExpression'&&n.callee.type==='MemberExpression'&&n.callee.property.name==='replace'&&n.arguments.length===2&&n.arguments[0].value==='.'&&n.arguments[1].value===','&&li.decimal!==',')o.push([n.arguments[1].start,n.arguments[1].end,`'${li.decimal}'`]);
  if(n.type==='CallExpression'&&n.callee.type==='MemberExpression'&&n.callee.property.name==='join'&&n.arguments[0]?.value===' e ')o.push([n.arguments[0].start,n.arguments[0].end,`' ${li.e} '`]);
  if(n.type==='Literal'&&n.value==='pt-BR')o.push([n.start,n.end,`'${li.local}'`]);
  for(const c in n)if(c!=='type'&&n[c]&&typeof n[c]==='object')V(n[c])};V(ast);return o}
module.exports={curtos,gerais};

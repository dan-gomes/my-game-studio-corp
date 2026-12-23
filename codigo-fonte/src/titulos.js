/* ============================================================
   TÍTULOS DE VIDA E CONQUISTAS
   Cada vida termina com um título. A coleção passa de uma
   partida para outra. As conquistas aparecem no caminho.
   ============================================================ */
/* [nome, frase, dica, quanto combina com a vida] */
Object.assign(FAX,{
 trab:['Vida de trabalho','Os jogos ficaram. O café também.','Vire muitas noites e escolha o trabalho.'],
 fam:['Coração da família','A mesa sempre teve mais um lugar.','Passe muito tempo com quem é da sua família.'],
 via:['Pé na estrada','O passaporte acabou antes da vontade.','Viaje sempre que der.'],
 rica:['Fortuna feita à mão','Começou com um computador emprestado.','Junte um patrimônio enorme.'],
 bem:['Mão estendida','Muita gente tem uma história para contar.','Ajude quem precisa, a vida toda.'],
 lenda:['Lenda dos games','Uma geração inteira cresceu com os seus jogos.','Encha a estante de troféus.'],
 simples:['Vida simples','Teve pouco, e viveu muito.','Uma vida sem exageros.'],
 solo:['Alma livre','Do jeito que quis, até o fim.','Sem casamento e sem filhos.'],
 cheia:['Casa cheia','Faltava cadeira, nunca faltou barulho.','Crie quatro filhos ou mais.'],
 arte:['Artista a vida inteira','Deixou uma parede pintada e um violão afinado.','Leve várias habilidades longe.'],
 musica:['A trilha sonora da rua','Ainda assobiam, sem saber de quem é.','Chegue ao máximo no violão.'],
 chef:['A melhor mesa da cidade','A receita foi junto. O cheiro ficou.','Chegue ao máximo na cozinha.'],
 poliglota:['Cidadania do mundo','Sabia pedir desculpa em cinco idiomas, e quase não precisou.','Chegue ao máximo em outro idioma.'],
 letras:['Páginas marcadas','Os livros têm orelhas dobradas em todas as páginas boas.','Chegue ao máximo na escrita.'],
 jardim:['Mãos de terra','Na primavera, a rua inteira lembra.','Chegue ao máximo no jardim.'],
 oficina:['Conserta-se tudo','Tem um pedaço seu dentro de cada relógio do bairro.','Chegue ao máximo nos consertos.'],
 tabuleiro:['Xeque-mate, com calma','A cadeira da praça continua vaga às terças.','Chegue ao máximo no xadrez.'],
 olhar:['O olhar que ficou','Você quase nunca aparece nas fotos. Quem olha com atenção, vê.','Chegue ao máximo na fotografia.'],
 dojo:['Faixa preta em paciência','Nunca precisou usar. Era esse o segredo.','Chegue ao máximo na arte marcial.'],
 tudo:['Aprendeu de tudo','Perguntavam: “você também sabe isso?”','Leve cinco habilidades até a metade.'],
 atleta:['Fôlego de sobra','A cidade acordava, e você já estava voltando.','Cuide do corpo a vida inteira.'],
 sabia:['Biblioteca viva','Quando perguntavam, você dizia: “depende”.','Leia muito e mantenha a cabeça afiada.'],
 risco:['Tudo ou nada','Metade deu errado. A outra metade virou lenda.','Aceite as apostas mais arriscadas.'],
 cem:['Um século inteiro','Viu a rua ganhar luz, tela e silêncio.','Viva até os cem anos.'],
 cedo:['Uma vida breve e acesa','Faltou tempo. Sobrou vontade.','Parta antes dos sessenta.'],
 amorv:['Um amor comprido','Discutiram a mesma toalha por quarenta anos.','Passe quarenta anos com a mesma pessoa.'],
 recom:['Mestre em recomeços','Fez as malas tantas vezes que aprendeu a levar pouco.','Recomece no amor três vezes.'],
 vovo:['A árvore toda','Era preciso duas mesas para o Natal.','Tenha cinco netos ou mais.'],
 bichos:['Quem abriu a porta','Todo bicho perdido da cidade sabia o endereço.','Cuide de quatro bichos ou mais.'],
 famosa:['Estrela da rede','Milhões de pessoas sabiam o que você comeu no café.','Passe de um milhão de seguidores.'],
 estilo:['Um jeito só seu','Tentaram copiar. Ficou uma cópia.','Termine a vida com o estilo lá no alto.'],
 divida:['Deixou saudade e boletos','O banco também foi ao enterro.','Termine com a carteira no vermelho.'],
 dinast:['Sangue de fliperama','Três gerações, a mesma mania de bater na mesa.','Chegue à terceira geração da família.'],
 cidade:['Quem fundou a praça','Uma cidade inteira sabe onde você morava.','Faça a sua cidade crescer muito.'],
 lua:['Endereço: Lua','Deixou pegadas que o vento não apaga.','Termine a vida morando na Lua.'],
 amigo:['Amizade desde sempre','Começou com um lanche dividido no portão da escola.','Mantenha até o fim a amizade de infância.'],
 sorriso:['Morreu rindo','A última piada era boa. Ninguém consegue contar.','Mantenha o humor lá em cima até o fim.'],
 ponta:['Nenhuma ponta solta','Tudo o que a infância deixou, a vida resolveu.','Resolva cinco histórias que vieram da infância.'],
 colecao:['Casa museu','Cada objeto tem uma história, e uma camada de pó.','Tenha quinze bens.'],
 mestre:['Quem ensinou a todos','Deixou mais alunos do que jogos.','Ensine, mude a vida de quem aprende.']});
/* quanto da vida foi para isso, comparado com o comum */
const parte_=(c,k,r)=>{const t=Object.values(c).reduce((a,b)=>a+b,0)||1,n=c[k]||0;return Math.min(3.3,2.25*(n/t)/r)*Math.min(1,n/24)};
const FXS={arte:(S,v)=>Object.values(v.hb||{}).reduce((a,x)=>a+x,0)>260?2.7:0,tudo:(S,v)=>Object.values(v.hb||{}).filter(x=>x>=50).length>=5?3:0,atleta:(S,v,c,a)=>parte_(c,'corpo',.095)+(a>79&&v.b.sa>62?.5:0),sabia:(S,v,c)=>v.b.ca>74?parte_(c,'le',.088):0,risco:(S,v,c)=>Math.sqrt(c.risco||0)*1.05,
 cem:(S,v,c,a)=>a>=100?4.6:0,cedo:(S,v,c,a)=>v.fim&&a<60?2.6:0,amorv:(S,v)=>v.pa.some(p=>p.k==='conj'&&p.cs&&((p.v?S.week:p.fm)-p.cs)/48>=40)?2.9:0,recom:(S,v)=>v.pa.filter(p=>p.k==='ex').length>=3?3:0,vovo:(S,v)=>v.pa.filter(p=>p.k==='neto').length>=5?2.9:0,bichos:(S,v)=>v.pa.filter(p=>p.k==='pet').length>=4?2.8:0,famosa:(S,v)=>(v.sg||0)>=1e6?3.1:0,
 estilo:(S,v)=>v.b.es>=90?2.7:0,divida:(S,v)=>v.c<0?3.2:0,dinast:(S,v)=>v.ger>=3?2.4:0,cidade:(S,v)=>S.cid&&S.cid.pop>4e4?2.6:0,lua:(S,v)=>v.lar==='lua'?3.3:0,amigo:(S,v,c,a)=>a>59&&v.pa.some(p=>p.v&&p.rt==='De infância'&&p.re>=70)?2.75:0,sorriso:(S,v)=>v.b.hu>=88?2.6:0,ponta:(S,v,c)=>(c.volta||0)>=5?3:0,colecao:(S,v)=>v.be.length>=15?2.7:0,mestre:(S,v,c)=>parte_(c,'ens',.05)};
for(const[k,h]of[['musica','violao'],['chef','cozinha'],['poliglota','idioma'],['letras','escrita'],['jardim','jardim'],['oficina','mecanica'],['tabuleiro','xadrez'],['olhar','foto'],['dojo','luta']])FXS[k]=(S,v)=>nivH(v,h)>=98?2.95+h.length*.01:0;
function pontosX(S){const v=S.vi,c=v.ct,n=filhos(v).length,a=v.fim?.a||idadeV(S),q=x=>Math.sqrt(x||0),o={trab:Math.min(3.3,q((c.trab||0)*3+v.cr)*.3),fam:parte_(c,'fam',.58),via:Math.min(3.4,q(c.via)*.46),rica:Math.min(2.6,Math.max(0,Math.log10(Math.max(1,patri(v)/zv(S)))-4.7)*1.1),bem:parte_(c,'bem',.115),lenda:Math.min(2.4,S.troph.filter(t=>t.c!=='abacaxi').length*.07),cheia:n>3?2.7:0,solo:!n&&!v.pa.some(p=>p.k==='conj')?1.9:0,simples:1};for(const k in FXS)o[k]=FXS[k](S,v,c,a)||0;return o}
/* entre dois parecidos, o jogo prefere um que você ainda não tem */
const faixaV=S=>{const p=pontosX(S),t=S.fx||{};return Object.keys(p).sort((a,b)=>p[b]-(t[b]?.35:0)-p[a]+(t[a]?.35:0))[0]};
/* ---------- conquistas ---------- */
const CQ=[['g1','Dentro de casa','casa',[
 ['chave','A primeira chave','Saia da casa dos pais',(S,v)=>v.lar!=='pais'],['jantar','Mesa para seis','Tenha cinco pessoas morando com você',(S,v)=>moraC(S,v).filter(p=>p.k!=='pet').length>=5],['mansao','Um cômodo sem nome','More em uma mansão, ilha ou na Lua',(S,v)=>confV(v)>=6],['quinze','Onde eu coloco isso?','Tenha dez bens',(S,v)=>v.be.length>=10],['garagem','Nada cabe na garagem','Tenha três veículos',(S,v)=>v.be.filter(b=>BE[b.k].g==='rua').length>=3],['pet3','Pelo no sofá','Tenha três bichos ao mesmo tempo',(S,v)=>deK(v,'pet').length>=3],['prato','Prato cheio','Tenha todas as pessoas da casa com carinho acima de 80',(S,v)=>{const l=moraC(S,v);return l.length>2&&l.every(p=>p.re>80)}]]],
 ['g2','Amor e família','fam',[
 ['namoro','Frio na barriga','Comece um namoro',(S,v)=>!!parV(v)],['alianca','Sim','Case',(S,v)=>v.pa.some(p=>p.k==='conj')],['prata','Bodas de prata','Vinte e cinco anos de casamento',(S,v)=>v.pa.some(p=>p.k==='conj'&&p.v&&p.cs&&(S.week-p.cs)/48>=25)],['ouro','Bodas de ouro','Cinquenta anos de casamento',(S,v)=>v.pa.some(p=>p.k==='conj'&&p.v&&p.cs&&(S.week-p.cs)/48>=50)],['bebe','Três da manhã','Tenha um filho ou uma filha',(S,v)=>v.pa.some(p=>p.k==='filho')],['trio','Banco de trás','Tenha três filhos',(S,v)=>v.pa.filter(p=>p.k==='filho').length>=3],['adota','O quarto já tinha cor','Adote',(S,v)=>v.pa.some(p=>p.ado)],['neto','Agora é outra fase','Tenha um neto ou uma neta',(S,v)=>v.pa.some(p=>p.k==='neto')],['socio','Crachá com sobrenome','Alguém da família trabalha no estúdio',(S,v)=>S.staff.some(s=>s.fam)],['paz','Mesa em paz','Toda a família com carinho acima de 70',(S,v)=>{const l=deK(v,'mae','pai','irm','avo','filho','conj');return l.length>3&&l.every(p=>p.re>70)}],['ex','Cumprimentar de perto','Um ex com carinho acima de 50',(S,v)=>v.pa.some(p=>p.k==='ex'&&p.re>50)],['melhor','Para a vida toda','Uma amizade com carinho 95',(S,v)=>deK(v,'amigo').some(p=>p.re>=95)],['turma','Turma grande','Tenha cinco amizades',(S,v)=>deK(v,'amigo').length>=5]]],
 ['g3','O tempo','rel',[
 ['a30','O joelho avisou','Chegue aos 30',(S,v,a)=>a>=30],['a50','Meio século','Chegue aos 50',(S,v,a)=>a>=50],['a70','Fase bônus','Chegue aos 70',(S,v,a)=>a>=70],['a90','Recorde pessoal','Chegue aos 90',(S,v,a)=>a>=90],['a100','Três dígitos','Chegue aos 100',(S,v,a)=>a>=100],['infancia','Tudo começou assim','Viva a infância inteira',(S,v)=>!!v.iok],['ger2','A chave muda de mão','Chegue à segunda geração',(S,v)=>v.ger>=2],['ger4','Árvore com raiz','Chegue à quarta geração',(S,v)=>v.ger>=4],['volta1','O passado bateu na porta','Uma história da infância voltou',(S,v)=>(v.ct.volta||0)>=1],['volta5','Tudo volta','Cinco histórias da infância voltaram',(S,v)=>(v.ct.volta||0)>=5],['dec50','Cinquenta escolhas','Tome cinquenta decisões',(S,v)=>(v.nd||0)>=50],['dec150','O rumo é seu','Tome cento e cinquenta decisões',(S,v)=>(v.nd||0)>=150]]],
 ['g4','Corpo e cabeça','corpo',[
 ['cem','Todas as luzes acesas','Saúde e humor acima de 85',(S,v)=>v.b.sa>85&&v.b.hu>85],['sabio','A resposta é “depende”','Cabeça em 90',(S,v)=>v.b.ca>=90],['estilo','Todo mundo olhou','Estilo em 90',(S,v)=>v.b.es>=90],['cura','Exame sem asterisco','Trate um problema de saúde',(S,v)=>(v.ct.corpo||0)>0&&v.log.some(l=>/^Cuidou da saúde/.test(l[1]))],['nota','Três consultas marcadas','Tenha três problemas de saúde ao mesmo tempo',(S,v)=>(v.dz||[]).length>=3],['inteiro','Inteiro aos 80','Chegue aos 80 sem nenhum problema de saúde',(S,v,a)=>a>=80&&!(v.dz||[]).length],['fundo','Fundo do poço tem escada','Saia de um humor abaixo de 20',(S,v)=>v.fnd&&v.b.hu>55]]],
 ['g5','Aprender','hb',[
 ['h1','Os três primeiros acordes','Uma habilidade em 25',(S,v)=>Object.values(v.hb||{}).some(x=>x>=25)],['h50','Já pedem para ver','Uma habilidade em 50',(S,v)=>Object.values(v.hb||{}).some(x=>x>=50)],['h100','Ninguém ensina mais nada','Uma habilidade em 100',(S,v)=>Object.values(v.hb||{}).some(x=>x>=100)],['h3','Mãos ocupadas','Três habilidades em 50',(S,v)=>Object.values(v.hb||{}).filter(x=>x>=50).length>=3],['hall','Canivete suíço','Oito habilidades em 25',(S,v)=>Object.values(v.hb||{}).filter(x=>x>=25).length>=8],['diploma','A moldura no banheiro','Termine um curso',(S,v)=>!!v.mk?.diploma]]],
 ['g6','Dinheiro e estrada','din',[
 ['cem1','O primeiro salário','Colete dinheiro do estúdio',(S,v)=>(v.gn||0)>0],['pat1','Dá para dormir','Patrimônio que paga dez anos de contas',(S,v)=>patri(v)>contasV(S)*120],['pat2','Dinheiro que não acaba','Patrimônio que paga cem anos de contas',(S,v)=>patri(v)>contasV(S)*1200],['zero','Macarrão e cebola','Fique com a carteira no vermelho',(S,v)=>v.c<0],['via1','Carimbo novo','Viaje',(S,v)=>(v.ct.via||0)>=1],['via10','Mala sempre pronta','Dez viagens',(S,v)=>(v.ct.via||0)>=10],['aporte','Do próprio bolso','Coloque dinheiro seu no estúdio',(S,v)=>(v.ct.aporte||0)>0],['bem1','Sem placa','Ajude alguém',(S,v)=>(v.ct.bem||0)>=1],['bem40','A rua inteira sabe','Quarenta gestos de ajuda',(S,v)=>(v.ct.bem||0)>=40]]],
 ['g7','Fama e rede','rede',[
 ['sg1','Oi, internet','Publique alguma coisa',(S,v)=>(v.ct.rede||0)>0],['sg10','Dez mil janelas','Dez mil seguidores',(S,v)=>(v.sg||0)>=1e4],['sg1m','Um milhão','Um milhão de seguidores',(S,v)=>(v.sg||0)>=1e6],['livro','O cavalo vendeu mais','Publique um livro',(S,v)=>v.log.some(l=>l[1]==='O seu livro chegou às lojas')],['filme','Não teve explosão','Vire filme',(S,v)=>v.log.some(l=>l[1]==='Querem fazer um filme sobre você')],['obra','Pelo conjunto da obra','Receba um prêmio pela vida inteira',(S,v)=>v.log.some(l=>l[1]==='Um prêmio pelo conjunto da obra')]]],
 ['g8','Só para quem insiste','luta',[
  ['t10','Dez vidas diferentes','Dez títulos de vida na coleção',S=>Object.keys(S.fx||{}).length>=10],['t25','Vinte e cinco vidas','Vinte e cinco títulos na coleção',S=>Object.keys(S.fx||{}).length>=25],['t40','Todas as vidas','Os quarenta títulos de vida',S=>Object.keys(S.fx||{}).length>=40],['h100x5','Cinco vezes mestre','Cinco habilidades em 100',(S,v)=>Object.values(v.hb||{}).filter(x=>x>=100).length>=5],['h100x10','Tudo o que dá para saber','As dez habilidades em 100',(S,v)=>Object.values(v.hb||{}).filter(x=>x>=100).length>=10],['via40','O avião já sabe o seu nome','Quarenta viagens',(S,v)=>(v.ct.via||0)>=40],['bem150','Ninguém ficou para trás','Cento e cinquenta gestos de ajuda',(S,v)=>(v.ct.bem||0)>=150],['diam','Bodas de diamante','Sessenta anos de casamento',(S,v)=>v.pa.some(p=>p.k==='conj'&&p.v&&p.cs&&(S.week-p.cs)/48>=60)],['a110','A vela não cabe no bolo','Chegue aos 110',(S,v,a)=>a>=110],['ger7','Sete gerações','Chegue à sétima geração',(S,v)=>v.ger>=7],['volta8','A infância inteira de volta','Oito histórias da infância voltaram na mesma vida',(S,v)=>(v.ct.volta||0)>=8],['sg100','Metade do planeta','Cem milhões de seguidores',(S,v)=>(v.sg||0)>=1e8],['pat3','Mais do que dá para contar','Patrimônio que paga mil anos de contas',(S,v)=>patri(v)>contasV(S)*12e3],['be30','Falta parede','Tenha trinta bens',(S,v)=>v.be.length>=30],['luz','Tudo aceso','As quatro barras acima de 90',(S,v)=>Object.values(v.b).every(x=>x>90)],['mesa12','Doze à mesa','Doze pessoas vivas com carinho acima de 85',(S,v)=>vivos(v).filter(p=>p.k!=='pet'&&p.re>85).length>=12]]]];
const CQT=CQ.flatMap(g=>g[3]);
function vigiaCq(S){const v=S.vi;if(!v||v.fim)return[];const a=idadeV(S),pr=!S.cq,n=[];S.cq=S.cq||{};if(v.b.hu<20)v.fnd=1;for(const[id,nm,,f]of CQT)if(!S.cq[id]){let ok;try{ok=f(S,v,a)}catch(e){ok=0}if(ok){S.cq[id]=S.week||1;n.push(nm)}}
 if(n.length){if(pr&&n.length>2)S.pend.push({t:'toast',d:`Conquistas de vida: ${n.length} você já tinha feito. Estão na sua História.`});else for(const x of n){S.rp+=3;bV(v,'hu',3);S.pend.push({t:'toast',d:`Conquista: ${x}`})}}return n}

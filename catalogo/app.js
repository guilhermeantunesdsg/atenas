// Scroll suave (Lenis). Desligado para quem pede menos movimento ou se a biblioteca não carregar.
const lenis = (window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  ? new Lenis({lerp:0.1, autoRaf:true, anchors:{offset:-150}}) : null;
{
const P = window.PRODUCTS;
const CATS = [
  ['tinto','Tintos'],['branco','Brancos'],['rose','Rosés'],['espumante','Espumantes e frisantes'],
  ['sobremesa','Porto e sobremesa'],['semalcool','Sem álcool'],['destilado','Destilados e charutos'],
  ['azeite','Azeites'],['queijo','Queijos e frios'],['emporio','Empório'],['casa','Casa e acessórios'],['presente','Para presentear']
];
const TYPE = {tinto:'Tinto',branco:'Branco',rose:'Rosé',espumante:'Espumante',sobremesa:'Fortificado',semalcool:'Sem álcool',destilado:'Destilado',azeite:'Azeite',queijo:'Queijos e frios',emporio:'Empório',casa:'Casa',presente:'Presente'};
const WA = '5538998484691';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl = v => v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

const LIQ = {tinto:'#5c1526',branco:'#d9c47e',rose:'#e9a3a6',espumante:'#cdb46d',sobremesa:'#7a3216',semalcool:'#8b4e62',destilado:'#c07a2c',azeite:'#9a9a32'};
function ph(c){
  const g = '#b8904d';
  if (LIQ[c]) return `<svg viewBox="0 0 60 160" aria-hidden="true"><path d="M24 6h12v34c0 8 12 14 12 30v80c0 4-3 6-6 6H18c-3 0-6-2-6-6V70c0-16 12-22 12-30z" fill="${LIQ[c]}" stroke="${g}" stroke-width="1.5"/><rect x="16" y="88" width="28" height="34" rx="2" fill="#f6eee2" stroke="${g}"/><path d="M22 105h16" stroke="${g}"/></svg>`;
  if (c==='queijo') return `<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M8 40 92 14l20 26v34H8z" fill="#ecd08a" stroke="${g}" stroke-width="1.5"/><path d="M8 40h104" stroke="${g}"/><circle cx="40" cy="58" r="6" fill="#d9b86a"/><circle cx="74" cy="54" r="4" fill="#d9b86a"/><circle cx="92" cy="64" r="5" fill="#d9b86a"/></svg>`;
  if (c==='presente') return `<svg viewBox="0 0 120 110" aria-hidden="true"><rect x="14" y="40" width="92" height="62" fill="#5c1526" stroke="${g}" stroke-width="1.5"/><rect x="8" y="28" width="104" height="16" fill="#6b1b2e" stroke="${g}" stroke-width="1.5"/><path d="M60 28v74" stroke="${g}" stroke-width="5"/><path d="M60 28c-14-22-34-8-18 0m18 0c14-22 34-8 18 0" fill="none" stroke="${g}" stroke-width="3"/></svg>`;
  if (c==='casa') return `<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M22 30h62v38c0 14-12 24-28 24h-6c-16 0-28-10-28-24z" fill="#e9dcc8" stroke="${g}" stroke-width="1.5"/><path d="M84 40c18 0 18 26 0 26" fill="none" stroke="${g}" stroke-width="5"/><path d="M30 52h46" stroke="#3a6ea5" stroke-width="3"/></svg>`;
  return `<svg viewBox="0 0 100 110" aria-hidden="true"><rect x="22" y="10" width="56" height="16" rx="3" fill="#6b1b2e" stroke="${g}" stroke-width="1.5"/><path d="M18 30h64v66c0 6-4 8-8 8H26c-4 0-8-2-8-8z" fill="#e9dcc8" stroke="${g}" stroke-width="1.5"/><rect x="26" y="52" width="48" height="26" fill="#f6eee2" stroke="${g}"/></svg>`;
}

const meta = p => [TYPE[p.c], p.o].filter(Boolean).join(' · ');
const waLink = p => `https://wa.me/${WA}?text=${encodeURIComponent(`Olá! Tenho interesse no ${p.n} (${brl(p.p)}), do catálogo da Atenas do Norte.`)}`;
const card = p => `<article class="card">
  <div class="pic">${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.n)}" loading="lazy">` : ph(p.c)}</div>
  <div class="info"><p class="meta">${esc(meta(p))}</p><h3>${esc(p.n)}</h3>${p.d ? `<p class="det">${esc(p.d)}</p>` : ''}
  <div class="buy"><strong>${brl(p.p)}</strong><a href="${waLink(p)}" target="_blank" rel="noopener" aria-label="Pedir ${esc(p.n)} pelo WhatsApp">Pedir</a></div></div>
</article>`;

const $ = id => document.getElementById(id);
const state = {q:'', cat:'all', country:'', sort:'name'};
try { Object.assign(state, JSON.parse(localStorage.getItem('atn-cat-filtros')||'{}')); } catch(e) {}

const countries = [...new Set(P.map(p=>p.o).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt'));
$('country').innerHTML = '<option value="">Todos os países</option>' + countries.map(c=>`<option>${esc(c)}</option>`).join('');
$('chips').innerHTML = [['all','Todos'],...CATS].map(([k,l])=>`<button type="button" data-k="${k}">${esc(l)}</button>`).join('');

function render(){
  const q = norm(state.q.trim());
  let list = P.filter(p => (state.cat==='all'||p.c===state.cat) && (!state.country||p.o===state.country) &&
    (!q || norm(`${p.n} ${p.d} ${p.o} ${TYPE[p.c]}`).includes(q)));
  const s = state.sort;
  list.sort(s==='asc'?(a,b)=>a.p-b.p : s==='desc'?(a,b)=>b.p-a.p : (a,b)=>a.n.localeCompare(b.n,'pt'));
  $('count').textContent = list.length === 1 ? '1 produto' : `${list.length} produtos`;
  const html = CATS.map(([k,l])=>{
    const items = list.filter(p=>p.c===k);
    if (!items.length) return '';
    return `<section class="cat" id="cat-${k}"><header><h2>${esc(l)}</h2><span>${items.length}</span></header><div class="grid">${items.map(card).join('')}</div></section>`;
  }).join('');
  $('list').innerHTML = html || `<p class="empty">Nenhum produto encontrado. Tente outro nome ou chame a gente no WhatsApp.</p>`;
  document.querySelectorAll('#chips button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.k===state.cat));
  $('q').value = state.q; $('country').value = state.country; $('sort').value = state.sort;
  try { localStorage.setItem('atn-cat-filtros', JSON.stringify(state)); } catch(e) {}
}
$('q').addEventListener('input', e=>{state.q=e.target.value; render();});
$('country').addEventListener('change', e=>{state.country=e.target.value; render();});
$('sort').addEventListener('change', e=>{state.sort=e.target.value; render();});
$('chips').addEventListener('click', e=>{const b=e.target.closest('button'); if(!b) return; state.cat=b.dataset.k; render(); lenis ? lenis.scrollTo($('list'),{offset:-150}) : $('list').scrollIntoView({behavior:'smooth',block:'start'});});
$('clear').addEventListener('click', ()=>{Object.assign(state,{q:'',cat:'all',country:'',sort:'name'}); render();});
addEventListener('claude:export', e=>e.detail.setRows('#list', P.map(p=>({Produto:p.n, Tipo:TYPE[p.c], País:p.o, Detalhe:p.d, Preço:brl(p.p)}))));
$('total').textContent = P.length;
render();
}

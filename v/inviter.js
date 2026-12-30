// « Inviter un ami » : ouvre le partage du téléphone, sinon copie le message. N'envoie rien tout seul.
(()=>{const b=document.getElementById('inviter'),m=document.getElementById('message');if(!b||!m)return;
const t=m.textContent.trim(),u=b.dataset.lien,mot=b.textContent;b.hidden=false;
const dit=x=>{b.textContent=x;setTimeout(()=>b.textContent=mot,2500)};
const copie=async()=>{try{await navigator.clipboard.writeText(t+' '+u);dit(b.dataset.ok)}catch(e){const s=getSelection(),r=document.createRange();r.selectNodeContents(m.parentNode);s.removeAllRanges();s.addRange(r);dit(b.dataset.main)}};
b.addEventListener('click',async()=>{if(!navigator.share)return copie();try{await navigator.share({text:t,url:u})}catch(e){if(e.name!=='AbortError')copie()}})})();

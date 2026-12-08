(() => {
'use strict';
const list=document.getElementById('resource-list');
const dialog=document.getElementById('preview');
const frame=document.getElementById('preview-frame');
function https(value){try{const u=new URL(value);return u.protocol==='https:'?u.href:null;}catch{return null;}}
for(const item of window.PORTFOLIO_LINKS||[]){
 const card=document.createElement('article');card.className='resource';
 const title=document.createElement('h3');title.textContent=item.title;
 const text=document.createElement('p');text.textContent=item.description;card.append(title,text);
 const url=https(item.url);
 if(url){
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='자료 열기 ↗';card.append(link);
  const embed=https(item.embedUrl);
  if(embed&&new URL(embed).hostname==='www.canva.com'&&typeof dialog.showModal==='function'){
   const button=document.createElement('button');button.type='button';button.textContent='여기서 미리보기';
   button.addEventListener('click',()=>{
    document.getElementById('preview-title').textContent=item.title;document.getElementById('preview-original').href=url;
    const iframe=document.createElement('iframe');iframe.src=embed;iframe.title=item.title;iframe.loading='lazy';iframe.referrerPolicy='no-referrer';iframe.allowFullscreen=true;
    frame.replaceChildren(iframe);dialog.showModal();
   });card.append(button);
  }
 }else{const status=document.createElement('p');status.textContent='공개 자료 준비 중';status.style.marginTop='16px';card.append(status);}
 list.append(card);
}
dialog.addEventListener('close',()=>frame.replaceChildren());
})();

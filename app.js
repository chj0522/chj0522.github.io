(() => {
'use strict';
const list=document.getElementById('resource-list');
function https(value){try{const u=new URL(value);return u.protocol==='https:'?u.href:null;}catch{return null;}}
for(const item of window.PORTFOLIO_LINKS||[]){
 const card=document.createElement('article');card.className='resource';
 const title=document.createElement('h3');title.textContent=item.title;
 const text=document.createElement('p');text.textContent=item.description;card.append(title,text);
 const url=https(item.url);
 if(url){
  const embed=https(item.embedUrl);
  if(embed&&new URL(embed).hostname==='www.canva.com'){
   const designId=new URL(embed).pathname.split('/')[2];
   card.id='ppt-'+designId;card.style.gridColumn='1 / -1';card.style.scrollMarginTop='24px';
   const hint=document.createElement('p');hint.textContent='슬라이드 아래의 ◀ ▶ 버튼으로 넘겨보세요. 전체 화면으로도 볼 수 있습니다.';hint.style.margin='12px 0';card.append(hint);
   const iframe=document.createElement('iframe');iframe.src=embed;iframe.title=item.title+' 슬라이드 뷰어';iframe.loading='lazy';iframe.referrerPolicy='no-referrer';iframe.allowFullscreen=true;
   iframe.style.cssText='display:block;width:100%;height:auto;aspect-ratio:16 / 10;border:1px solid #dce1e7;border-radius:4px;background:#fff';card.append(iframe);
  }
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Canva에서 원문 열기 ↗';card.append(link);
 }else{const status=document.createElement('p');status.textContent='공개 자료 준비 중';status.style.marginTop='16px';card.append(status);}
 list.append(card);
}
})();

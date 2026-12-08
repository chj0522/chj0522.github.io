(() => {
'use strict';
const list=document.getElementById('resource-list');
const projects={'DAHX-iaqnsU':'gongin','DAHWeNhv2dk':'fitpick'};
function https(value){try{const u=new URL(value);return u.protocol==='https:'?u.href:null;}catch{return null;}}
for(const item of window.PORTFOLIO_LINKS||[]){
 const card=document.createElement('aside');card.className='resource';
 const title=document.createElement('h3');title.textContent=item.title;
 const text=document.createElement('p');text.textContent=item.description;card.append(title,text);
 const url=https(item.url);let project=null;
 if(url){
  const embed=https(item.embedUrl);
  if(embed&&new URL(embed).hostname==='www.canva.com'){
   const designId=new URL(embed).pathname.split('/')[2];
   card.id='ppt-'+designId;project=document.getElementById(projects[designId]);
   const iframe=document.createElement('iframe');iframe.src=embed;iframe.title=item.title+' 슬라이드 뷰어';iframe.loading='lazy';iframe.referrerPolicy='no-referrer';iframe.allowFullscreen=true;iframe.className='presentation-frame';card.append(iframe);
   const hint=document.createElement('p');hint.className='presentation-hint';hint.textContent='◀ ▶로 넘기기 · 전체 화면 지원';card.append(hint);
  }
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='PPT 크게 보기 · Canva ↗';card.append(link);
 }else{const status=document.createElement('p');status.textContent='공개 자료 준비 중';status.style.marginTop='16px';card.append(status);}
 if(project){
  const description=document.createElement('div');description.className='project-explanation';
  while(project.firstChild)description.append(project.firstChild);
  project.classList.add('has-presentation');card.classList.add('project-presentation');
  project.append(description,card);
 }else list.append(card);
}
})();

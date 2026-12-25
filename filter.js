(() => {
  const rows = [...document.querySelectorAll('#papers li')];
  const input = document.querySelector('#query');
  const btns = [...document.querySelectorAll('button[data-key]')];
  let key='all';
  const filter=()=>{
    const terms = input.value.trim().toLowerCase().split(/\s+/);
    let hits=0;
    for(const row of rows){
      const txt=(row.textContent + ' '+row.dataset.topic).toLowerCase();
      row.hidden=(key!=='all' && row.dataset.topic!==key)||!terms.every(s=>txt.includes(s));
      if(!row.hidden) hits++;
    }
    document.querySelector('#count').textContent=hits + ' / ' + rows.length;
    document.querySelector('#none').hidden=!!hits;
  };
  for (const b of btns) b.addEventListener('click',()=>{
    key=b.dataset.key;
    for(const c of btns) c.setAttribute('aria-pressed',String(c===b));
    filter();
  });
  input.addEventListener('input',filter);
  for(const t of document.querySelectorAll('.tools')) t.hidden=false;
  filter();
})();

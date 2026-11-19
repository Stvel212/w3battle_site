// Mobile standings keep the original table data, links and translated headings.
(() => {
 if(typeof MutationObserver==='undefined'||!document.getElementById('app'))return;
 function labelStandings(){
  document.querySelectorAll('#lt table.lt, #lseason table.stable').forEach(table=>{
   const labels=[...table.querySelectorAll('thead th')].map(th=>th.textContent.trim());
   table.querySelectorAll('tbody tr[data-go]').forEach(row=>[...row.cells].forEach((cell,i)=>{
    if(cell.dataset.label!==labels[i])cell.dataset.label=labels[i]||'';
   }));
  });
 }
 new MutationObserver(labelStandings).observe(document.getElementById('app'),{childList:true,subtree:true});labelStandings();
})();


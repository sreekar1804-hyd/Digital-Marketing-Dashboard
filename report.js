// Weekly rows per channel: impressions, clicks, spend in INR, orders
const data={
 'Google Search':[[12500,625,4800,53],[14000,740,5300,62],[15000,720,5500,54],[15400,820,5800,76]],
 'Instagram':[[42000,840,4100,31],[48000,912,4600,38],[52000,1300,4900,68],[49000,980,4700,42]],
 'Facebook':[[32000,480,2900,19],[34000,510,3100,28],[35500,568,3300,24],[37000,592,3500,27]]
}
const $=s=>document.querySelector(s),money=x=>'₹'+x.toLocaleString('en-IN',{maximumFractionDigits:2}),pct=x=>(100*x).toFixed(2)+'%'
function render(){
 const week=+$('select').value
 const rows=Object.entries(data).map(([name,list])=>{
  const [views,clicks,spend,orders]=[0,1,2,3].map(k=>list.reduce((sum,r,i)=>sum+(!week||week===i+1?r[k]:0),0))
  return {name,views,clicks,spend,orders,revenue:orders*400,roas:orders*400/spend}
 }).sort((a,b)=>b.roas-a.roas)
 const total=k=>rows.reduce((s,r)=>s+r[k],0)
 $('section').innerHTML=Object.entries({'Ad spend':money(total('spend')),Orders:total('orders'),Revenue:money(total('revenue')),ROAS:(total('revenue')/total('spend')).toFixed(2)+'×'}).map(([k,v])=>'<article><small>'+k+'</small><b>'+v+'</b></article>').join('')
 const best=rows[0],last=rows[2]
 $('#chart').innerHTML=rows.map(r=>'<div class="row">'+r.name+'<strong>'+r.roas.toFixed(2)+'×</strong></div><i style="width:'+100*r.roas/best.roas+'%"></i>').join('')
 $('#note').innerHTML='<small>Next experiment</small><h2>Test '+best.name+'</h2>Move '+money(last.spend*.1)+' (10% of '+last.name+' spend) into '+best.name+' for a comparable period. It leads at '+money(best.spend/best.orders)+' per order. Hold the offer fixed and check whether total orders rise at the same budget.'
 const grid=[['Channel','Impressions','Clicks','Spend (INR)','Orders','Revenue (INR)','CTR','Conversion','CPA (INR)','ROAS'],...rows.map(r=>[r.name,r.views,r.clicks,r.spend,r.orders,r.revenue,pct(r.clicks/r.views),pct(r.orders/r.clicks),(r.spend/r.orders).toFixed(2),r.roas.toFixed(2)])]
 $('table').innerHTML=grid.map((row,i)=>{const tag=i?'td':'th';return '<tr>'+row.map(v=>'<'+tag+'>'+v+'</'+tag+'>').join('')+'</tr>'}).join('')
 $('button').onclick=()=>{const a=document.createElement('a');a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(grid.map(row=>row.join(',')).join('\r\n'));a.download='beanline-'+(week?'week-'+week:'all')+'.csv';a.click()}
}
$('select').onchange=render
render()

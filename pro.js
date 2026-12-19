/* ASEEL app — pro modules (19 Dec 2026): catalog & sales, production & stock, finance pack, controls */
(function(){
TABS.push(['products','Catalog'],['custom','Custom orders'],['shipments','Shipments'],['promos','Promo codes'],['checkpay','Payments to check'],['workshops','Workshop balances'],['fgstock','Finished stock'],['vat','VAT'],['partners','Partners & profit sharing'],['bs','Balance sheet'],['journal','Journal'],['activity','Activity & voids'],['settings','Settings & roles']);
var BASE_PAGES={home:home,orders:orders,prod:prod,stock:stock,cash:cash,pl:pl,designs:designs,customers:customers,weavers:weavers,report:report,forecast:forecast,margins:margins,commission:commission};
window.PAGES=Object.assign({},BASE_PAGES,{products:products,custom:custom,shipments:shipments,promos:promos,checkpay:checkpay,workshops:workshops,fgstock:fgstock,vat:vat,partners:partners,bs:bs,journal:journal,activity:activity,settings:settings});
window.render=function(){nav();if(!D)return;(PAGES[TAB]||home)()};
window.API={get run(){var h={};var p={withSuccessHandler:function(f){h.s=f;return p},withFailureHandler:function(f){h.f=f;return p}};['getData','saveRecord','deleteRecord','uploadFile','saveGet','delGet','refresh','restoreGet','settingGet'].forEach(function(nm){p[nm]=function(){apiCall(nm,[].slice.call(arguments),h.s,h.f)}});return p}};

/* ---------- forms ---------- */
F.Orders.splice(F.Orders.length-1,0,['Type','select:orderTypes'],['SKU','select:skus','Pick a product size to fill design, size and price'],['PromoCode','select:promoCodes'],['ProofStatus','select:proofStatus']);
F.Production.splice(F.Production.length-1,0,['SKU','select:skus'],['Qty','number','Pieces ordered'],['QtyAccepted','number','Pieces accepted when received'],['Place','select:places','Where accepted pieces go']);
F.Cash.splice(F.Cash.length-1,0,['ToAccount','select:accounts2','Transfers only'],['Partner','select:partnerNames','Capital in / withdrawals only'],['VAT','number','VAT included in the amount (if VAT registered)']);
F.Products=[['Name','text'],['NameAr','text'],['Kind','select:kinds'],['Collection','select:collections'],['Status','select:prodStatus2'],['Description','area'],['DescriptionAr','area'],['Notes','area'],['Attachment','file']];
F.Variants=[['SKU','text','e.g. LOT-160x230'],['ProductID','select:productIds'],['Size','text','e.g. 160×230 cm'],['WidthCm','number'],['LengthCm','number'],['Colourway','select:colourways'],['Price','number','List price incl. VAT'],['MinPrice','number'],['Cost','number','Expected cost'],['Status','select:prodStatus2'],['Notes','text']];
F.Collections=[['Name','text'],['NameAr','text'],['Notes','area']];
F.Colourways=[['Name','text'],['NameAr','text'],['Notes','area']];
F.Shipments=[['Date','date'],['OrderID','select:orderIds'],['Courier','select:couriers'],['Tracking','text'],['Status','select:shipStatus'],['CODAmount','number','Cash the courier collects'],['Fee','number','Courier fee'],['DeliveredDate','date'],['Notes','area'],['Attachment','file']];
F.PromoCodes=[['Code','text','e.g. WELCOME10'],['Type','select:promoTypes'],['Value','number','Percent or EGP'],['ValidFrom','date'],['ValidTo','date'],['MaxUses','number'],['Active','select:yesno'],['Notes','text']];
F.Places=[['Name','text'],['Type','select:placeTypes'],['Notes','area']];
F.Batches=[['Date','date'],['SKU','select:skus'],['Qty','number'],['UnitCost','number','Cost per piece'],['Place','select:places'],['ProductionID','select:prodIds'],['Notes','area'],['Attachment','file']];
F.FGMoves=[['Date','date'],['Type','select:fgTypes'],['SKU','select:skus'],['Qty','number','Adjust: minus for a missing piece'],['FromPlace','select:places'],['ToPlace','select:places'],['OrderID','select:orderIds'],['Reason','area'],['Attachment','file']];
var KEYF={Materials:'Code',Variants:'SKU',Collections:'Name',Colourways:'Name',PromoCodes:'Code',Places:'Name'};
var DATA={Orders:'orders',Production:'production',Cash:'cash',StockMoves:'moves',Adjustments:'adjustments',Materials:'materials',Products:'products',Variants:'variants',Collections:'collections',Colourways:'colourways',Shipments:'shipments',PromoCodes:'promoCodes',Places:'places',Batches:'batches',FGMoves:'fGMoves'};
function rows(t){return D[DATA[t]]||[]}
function rowOf(t,id){var k=KEYF[t]||'ID';return rows(t).filter(function(x){return String(x[k])===String(id)})[0]}
function prodName(id){var p=rowOf('Products',id);return p?p.Name:id}
function skuLabel(s){var v=rowOf('Variants',s);return v?(s+' · '+prodName(v.ProductID)+' '+v.Size):s}
var oOpts=opts;
window.opts=function(k){
  if(k==='orderTypes')return ['Ready','Custom'];
  if(k==='skus')return ['' ].concat((D.variants||[]).map(function(v){return v.SKU+' · '+prodName(v.ProductID)+' '+v.Size}));
  if(k==='promoCodes')return ['' ].concat((D.promoCodes||[]).filter(function(p){return p.Active!=='No'}).map(function(p){return p.Code+' · '+(p.Type==='Percent'?p.Value+'%':money(p.Value))}));
  if(k==='proofStatus')return D.lists.proofStatus||['','To quote','Proof sent','Approved','Rejected'];
  if(k==='places')return ['' ].concat((D.places||[]).map(function(p){return p.Name}));
  if(k==='accounts2')return ['' ].concat(D.lists.accounts);
  if(k==='partnerNames')return ['' ].concat(Object.keys(D.calc.partners||{}));
  if(k==='kinds')return D.lists.kinds||['Carpet','Kilim','Set'];
  if(k==='collections')return ['' ].concat((D.collections||[]).map(function(c){return c.Name}));
  if(k==='colourways')return ['' ].concat((D.colourways||[]).map(function(c){return c.Name}));
  if(k==='prodStatus2')return ['Active','Draft','Archived'];
  if(k==='productIds')return (D.products||[]).map(function(p){return p.ID+' · '+p.Name});
  if(k==='couriers')return D.lists.couriers||['Bosta','Own driver','Customer pickup','Other'];
  if(k==='shipStatus')return D.lists.shipStatus;
  if(k==='promoTypes')return ['Percent','Fixed'];
  if(k==='yesno')return ['Yes','No'];
  if(k==='placeTypes')return ['Store','Workshop','Consignment','Other'];
  if(k==='fgTypes')return D.lists.fgTypes;
  if(k==='moveTypes')return ['Purchase','Issue','Adjust'];
  return oOpts(k);
};
var oLbl=lbl;
window.lbl=function(k){return {SKU:'Product size (SKU)',PromoCode:'Promo code',ProofStatus:'Proof / quote',QtyAccepted:'Qty accepted',ToAccount:'To account',VAT:'VAT in amount',NameAr:'Name (Arabic)',DescriptionAr:'Description (Arabic)',ProductID:'Product',WidthCm:'Width cm',LengthCm:'Length cm',MinPrice:'Min price',CODAmount:'Cash on delivery',DeliveredDate:'Delivered on',ValidFrom:'Valid from',ValidTo:'Valid to',MaxUses:'Max uses',FromPlace:'From',ToPlace:'To'}[k]||oLbl(k)};
window.dlist=(function(o){return function(k){if(k==='Salesperson'){var s={};D.orders.forEach(function(x){if(x.Salesperson)s[x.Salesperson]=1});return Object.keys(s)}return o(k)}})(dlist);
var oForm=form;
window.form=function(table,rec,title,extra){
  oForm(table,rec,title,extra);
  var sh=$('sheet');
  sh.querySelectorAll('.btn.red').forEach(function(b){b.textContent='Void…'});
  if(KEYF[table]&&rec[KEYF[table]]&&!sh.querySelector('.btn.red')){var a=sh.querySelector('.actions');if(a)a.insertAdjacentHTML('afterbegin','<button class="btn red" onclick="del(\''+table+'\',\''+esc(rec[KEYF[table]])+'\')">Void…</button>')}
  if(KEYF[table]&&rec[KEYF[table]]){var kf=$('f_'+KEYF[table]);if(kf)kf.readOnly=true}
  var s=$('f_SKU');if(s&&table==='Orders')s.onchange=function(){var v=rowOf('Variants',s.value);if(!v)return;var p=rowOf('Products',v.ProductID)||{};if($('f_Design'))$('f_Design').value=p.Name||'';if($('f_Size'))$('f_Size').value=v.Size||'';var pe=$('f_Price');if(pe&&!n(pe.value)&&n(v.Price))pe.value=n(v.Price)*(n($('f_Qty')&&$('f_Qty').value)||1)};
  if(s&&table==='Production')s.onchange=function(){var v=rowOf('Variants',s.value);if(!v)return;var p=rowOf('Products',v.ProductID)||{};if($('f_Design'))$('f_Design').value=p.Name||'';if($('f_SizeM2')&&v.WidthCm&&v.LengthCm)$('f_SizeM2').value=Math.round(v.WidthCm*v.LengthCm/100)/100};
  var pc=$('f_PromoCode');if(pc)pc.onchange=function(){var p=rowOf('PromoCodes',pc.value),d=$('f_Discount'),pr=$('f_Price');if(!p||!d)return;var used=(D.calc.promo[p.Code]||{}).uses||0;if(p.MaxUses&&used>=n(p.MaxUses)){toast('This code has been used '+used+' time(s) — limit reached');return}if(p.ValidTo&&D.today>p.ValidTo){toast('This code expired on '+p.ValidTo);return}d.value=p.Type==='Percent'?Math.round(n(pr&&pr.value)*n(p.Value))/100:n(p.Value)};
  if(D.role==='viewer'){var sb=$('saveBtn');if(sb)sb.style.display='none'}
};
window.collect=function(table){var r={};F[table].forEach(function(fd){var e=$('f_'+fd[0]);if(e)r[fd[0]]=e.value});return r};
window.save=function(table,id,after){
  var r=collect(table),kf=KEYF[table];if(id&&!kf)r.ID=id;
  var orig=kf?rowOf(table,r[kf]||id):rowOf(table,id);
  if(orig)Object.keys(orig).forEach(function(k){if(r[k]===undefined)r[k]=orig[k]});
  $('saveBtn').disabled=true;
  var fi=$('f_file');if(fi&&fi.files&&fi.files[0]){toast('Uploading file…');fileToB64(fi.files[0],function(b64,mime,name){if(!b64){err({message:'Could not read the file'});return}API.run.withSuccessHandler(function(url){fi.value='';$('f_Attachment').value=url;save(table,id,after)}).withFailureHandler(err).uploadFile((r.ID||table)+' '+name,mime,b64)});return}
  API.run.withSuccessHandler(function(res){var o=JSON.parse(res),newId=o.id;setData(o.data);
    var pay=$('x_pay');
    if(table==='StockMoves'&&r.Type==='Purchase'&&pay&&pay.checked){API.run.withSuccessHandler(function(res){setData(JSON.parse(res).data);closeM();toast('Saved purchase + payment');render()}).withFailureHandler(err).saveGet('Cash',{Date:r.Date,Direction:'Out',Category:'Stock purchase (pieces & packaging)',Account:$('x_acc').value,Amount:n(r.Qty)*n(r.UnitCost),Description:'Stock '+newId+' · '+r.Code+' × '+r.Qty});return}
    closeM();toast('Saved '+newId);if(after)after(newId);else render();
  }).withFailureHandler(err).saveGet(table,r);
};
window.del=function(table,id){
  $('sheet').innerHTML='<h3>Void '+esc(id)+'</h3><div class="note" style="margin-top:0">Nothing is deleted. The entry is taken out of every total and kept in Activity &amp; voids, where it can be restored.</div><div class="form"><div class="full"><label>Why?</label><textarea id="x_why" rows="2"></textarea></div></div><div class="actions"><div class="sp"></div><button class="btn ghost" onclick="closeM()">Cancel</button><button class="btn red" id="saveBtn" onclick="doVoid(\''+table+'\',\''+esc(id)+'\')">Void</button></div>';
  $('modal').classList.add('on');
};
window.doVoid=function(table,id){var w=$('x_why').value.trim();if(!w){toast('Please say why');return}$('saveBtn').disabled=true;API.run.withSuccessHandler(function(res){setData(res);closeM();toast('Voided '+id);render()}).withFailureHandler(err).delGet(table,id,w)};
window.restore=function(table,id){
  $('sheet').innerHTML='<h3>Restore '+esc(id)+'</h3><div class="form"><div class="full"><label>Why?</label><textarea id="x_why" rows="2"></textarea></div></div><div class="actions"><div class="sp"></div><button class="btn ghost" onclick="closeM()">Cancel</button><button class="btn" id="saveBtn" onclick="doRestore(\''+table+'\',\''+esc(id)+'\')">Restore</button></div>';
  $('modal').classList.add('on');
};
window.doRestore=function(table,id){var w=$('x_why').value.trim();if(!w){toast('Please say why');return}$('saveBtn').disabled=true;API.run.withSuccessHandler(function(res){setData(res);closeM();toast('Restored '+id);render()}).withFailureHandler(err).restoreGet(table,id,w)};
function pick(t,rec,title,extra){form(t,rec||{},title,extra)}
window.pick=pick;
function btn(l,fn,ghost){return '<button class="btn'+(ghost?' ghost':'')+'" onclick="'+fn+'">'+l+'</button>'}
function bar(key,extra,right){return '<div class="bar"><input placeholder="Search…" value="'+esc(Q[key]||'')+'" oninput="Q.'+key+'=this.value;render()">'+(extra||'')+'<div class="sp"></div>'+(right||'')+'</div>'}
function js(s){return String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'")}

/* ---------- Catalog ---------- */
function products(){
  var V=D.variants||[],list=(D.products||[]).filter(function(p){return match(p,'pr')&&(!Q.pk||p.Kind===Q.pk)&&(Q.pa==='All'||!Q.pa&&p.Status!=='Archived'||p.Status===Q.pa)});
  var h=bar('pr',sel('pk',opts('kinds'),'All kinds')+sel('pa',['Active','Draft','Archived','All'],'Not archived'),btn('Collections',"go('products');Q.pv2='col';render()",1)+btn('Colourways',"Q.pv2='cw';render()",1)+btn('+ Add product',"pick('Products',{Kind:'Carpet',Status:'Active'},'New product')"));
  if(Q.pv2==='col'||Q.pv2==='cw'){var t=Q.pv2==='col'?'Collections':'Colourways',L=rows(t);
    h+='<h2>'+t+' <button class="btn ghost" style="margin-left:8px" onclick="Q.pv2=\'\';render()">Back to products</button></h2>'+table(['Name','Arabic','Products','Notes'],L.map(function(c){var k=t==='Collections'?(D.products||[]).filter(function(p){return p.Collection===c.Name}).length:V.filter(function(v){return v.Colourway===c.Name}).length;return ['<b>'+esc(c.Name)+'</b>','<span dir="rtl">'+esc(c.NameAr)+'</span>',k,esc(c.Notes)]}),[0,0,1,0],L.map(function(c){return "pick('"+t+"',rowOfG('"+t+"','"+js(c.Name)+"'),'"+t.slice(0,-1)+"')"}))+'<div class="actions" style="justify-content:flex-start">'+btn('+ Add '+t.slice(0,-1).toLowerCase(),"pick('"+t+"',{},'New "+t.slice(0,-1).toLowerCase()+"')")+'</div>';
    $('main').innerHTML=h;return}
  h+=table(['Product','Arabic','Kind','Collection','Status','Sizes','From','Stock'],list.map(function(p){var vs=V.filter(function(v){return v.ProductID===p.ID}),pr=vs.map(function(v){return n(v.Price)}).filter(Boolean),st=0;vs.forEach(function(v){var x=(D.calc.fg||[]).filter(function(g){return g.sku===v.SKU})[0];if(x)st+=x.onHand});return ['<b>'+esc(p.Name)+'</b>','<span dir="rtl">'+esc(p.NameAr)+'</span>',esc(p.Kind),esc(p.Collection),tag(p.Status==='Active'?'Delivered':p.Status==='Draft'?'Quote':'Cancelled').replace(/>[^<]*</,'>'+esc(p.Status)+'<'),vs.length,pr.length?money(Math.min.apply(null,pr)):'—',st||'—']}),[0,0,0,0,0,1,1,1],list.map(function(p){return "editProduct('"+p.ID+"')"}));
  h+='<div class="note">Each product has one or more sizes (SKUs) with their own price and cost. Picking a SKU on an order fills the design, size and price. Products came over from the Designs list on 19 Dec 2026.</div>';
  $('main').innerHTML=h;
}
window.rowOfG=rowOf;
window.editProduct=function(id){
  var p=rowOf('Products',id)||{Kind:'Carpet',Status:'Active'},vs=(D.variants||[]).filter(function(v){return v.ProductID===id});
  var ex=id?'<h3 style="margin-top:16px">Sizes &amp; prices</h3>'+table(['SKU','Size','Colourway','Price','Min','Cost','Margin','Status'],vs.map(function(v){return [esc(v.SKU),esc(v.Size),esc(v.Colourway),money(v.Price),v.MinPrice?money(v.MinPrice):'—',v.Cost?money(v.Cost):'—',n(v.Price)&&n(v.Cost)?pct((n(v.Price)-n(v.Cost))/n(v.Price)):'—',esc(v.Status)]}),[0,0,0,1,1,1,1,0],vs.map(function(v){return "pick('Variants',rowOfG('Variants','"+js(v.SKU)+"'),'Size "+js(v.SKU)+"')"}))+'<div class="actions" style="justify-content:flex-start">'+btn('+ Add size',"pick('Variants',{ProductID:'"+id+"',Status:'Active'},'New size')",1)+'</div>':'';
  form('Products',p,id?esc(p.Name)+' · '+id:'New product',ex);
};

/* ---------- Custom orders ---------- */
function custom(){
  var C=D.calc,list=D.orders.filter(function(o){return o.Type==='Custom'&&match(o,'cuo')&&(!Q.cps||o.ProofStatus===Q.cps)}).sort(function(a,b){return a.Date<b.Date?1:-1});
  var h=bar('cuo',sel('cps',['To quote','Proof sent','Approved','Rejected'],'Every proof stage'),btn('+ New custom order',"editOrder(null,{Type:'Custom',Status:'Quote',ProofStatus:'To quote'})"));
  h+=table(['Order','Date','Customer','Design','Size','Proof / quote','Status','Price','Paid','Balance'],list.map(function(o){var c=C.orders[o.ID];return [o.ID,o.Date,esc(o.Customer),esc(o.Design),esc(o.Size),o.ProofStatus?tag(o.ProofStatus):'—',tag(o.Status),money(c.gross),money(c.paid),money(c.balance)]}),[0,0,0,0,0,0,0,1,1,1],list.map(function(o){return "editOrder('"+o.ID+"')"}));
  h+='<div class="note">A custom order is an order with Type = Custom. Move it through To quote → Proof sent → Approved, attach the proof on the order, then order it from the weaver.</div>';
  $('main').innerHTML=h;
}

/* ---------- Shipments ---------- */
function shipments(){
  var list=(D.shipments||[]).filter(function(s){return match(s,'sh')&&(!Q.shs||s.Status===Q.shs)}).sort(function(a,b){return a.Date<b.Date?1:-1});
  var h=bar('sh',sel('shs',D.lists.shipStatus,'Every status'),btn('+ New shipment',"pick('Shipments',{Date:D.today,Status:'Booked',Courier:'Bosta'},'New shipment')"));
  h+=table(['No.','Date','Order','Customer','Courier','Tracking','Status','COD','Fee','Delivered'],list.map(function(s){var o=rowOf('Orders',s.OrderID)||{};return [s.ID,s.Date,esc(s.OrderID),esc(o.Customer),esc(s.Courier),esc(s.Tracking),tag(s.Status),s.CODAmount?money(s.CODAmount):'—',s.Fee?money(s.Fee):'—',esc(s.DeliveredDate)]}),[0,0,0,0,0,0,0,1,1,0],list.map(function(s){return "pick('Shipments',rowOfG('Shipments','"+s.ID+"'),'Shipment "+s.ID+"')"}));
  h+='<div class="note">When the courier pays out the cash on delivery, record it in Cash as a Customer payment on the order. Record the courier fee as a Delivery expense.</div>';
  $('main').innerHTML=h;
}

/* ---------- Promo codes ---------- */
function promos(){
  var list=(D.promoCodes||[]).filter(function(p){return match(p,'pc')});
  var h=bar('pc','',btn('+ New promo code',"pick('PromoCodes',{Type:'Percent',Active:'Yes'},'New promo code')"));
  h+=table(['Code','Discount','Valid','Uses','Discount given','Active'],list.map(function(p){var u=D.calc.promo[p.Code]||{uses:0,discount:0};return ['<b>'+esc(p.Code)+'</b>',p.Type==='Percent'?n(p.Value)+'%':money(p.Value),esc((p.ValidFrom||'…')+' → '+(p.ValidTo||'…')),u.uses+(p.MaxUses?' / '+p.MaxUses:''),money(u.discount),esc(p.Active||'Yes')]}),[0,1,0,1,1,0],list.map(function(p){return "pick('PromoCodes',rowOfG('PromoCodes','"+js(p.Code)+"'),'Promo "+js(p.Code)+"')"}));
  h+='<div class="note">Pick the code on an order and the discount fills in. Uses count orders that are not cancelled.</div>';
  $('main').innerHTML=h;
}

/* ---------- Payments to check ---------- */
function checkpay(){
  var list=D.cash.filter(function(c){return c.Category==='Customer payment'&&c.Direction==='In'&&c.Checked!=='Yes'}).sort(function(a,b){return a.Date<b.Date?1:-1});
  var done=D.cash.filter(function(c){return c.Checked==='Yes'}).length;
  var h='<div class="grid">'+kpi('To check',list.length,money(list.reduce(function(s,c){return s+n(c.Amount)},0)))+kpi('Checked',done,'against the bank / InstaPay app')+'</div>';
  h+=table(['ID','Date','Account','Order','Amount','Description',''],list.map(function(c){return [c.ID,c.Date,esc(c.Account),esc(c.OrderID),money(c.Amount),esc(c.Description),'<button class="btn ghost" onclick="event.stopPropagation();markChecked(\''+c.ID+'\')">Checked ✓</button>']}),[0,0,0,0,1,0,0],list.map(function(c){return "editCash('"+c.ID+"')"}));
  h+='<div class="note">Check each customer payment against the bank statement or the InstaPay app, then mark it checked. The change is logged under your name.</div>';
  $('main').innerHTML=h;
}
window.markChecked=function(id){var c=Object.assign({},rowOf('Cash',id),{Checked:'Yes'});API.run.withSuccessHandler(function(res){setData(JSON.parse(res).data);toast('Checked '+id);render()}).withFailureHandler(err).saveGet('Cash',c)};

/* ---------- Workshop balances ---------- */
function workshops(){
  var W=(D.calc.workshops||[]).filter(function(w){return match(w,'ws')});
  var h=bar('ws','',btn('+ New weaver order',"editProd()"));
  h+='<div class="grid">'+W.map(function(w){return '<div class="card kpi" style="cursor:pointer" onclick="wsOpen(\''+js(w.name)+'\')"><div class="l">'+esc(w.name)+'</div><div class="v '+(w.balance>0.5?'neg':'')+'">'+(w.balance>=0?'We owe ':'Advance ')+money(Math.abs(w.balance))+'</div><div class="s">Accepted '+money(w.accepted)+' · paid '+money(w.paid)+'</div></div>'}).join('')+'</div>';
  h+='<div class="note">What we owe each workshop for accepted pieces, after deposits and payments. A piece counts as accepted when its weaver order is marked Received. Money paid before acceptance shows as an advance.</div>';
  $('main').innerHTML=h;
}
window.wsOpen=function(name){var w=(D.calc.workshops||[]).filter(function(x){return x.name===name})[0];if(!w)return;var run=0;
  var h='<h3>'+esc(name)+'</h3><div class="note" style="margin-top:0">'+(w.balance>=0?'We owe ':'Advance paid ')+'<b>'+money(Math.abs(w.balance))+'</b></div>'+table(['Date','What','Ref','Amount','Balance'],w.lines.map(function(l){run+=l.amount;return [l.date,esc(l.what),esc(l.ref),money(l.amount),money(run)]}),[0,0,0,1,1]);
  h+='<div class="actions"><button class="btn ghost" onclick="closeM()">Close</button><button class="btn" onclick="form(\'Cash\',{Date:D.today,Direction:\'Out\',Category:\'Weaver payment\',Account:\'Bank\'},\'Pay '+js(name)+'\')">+ Record payment</button></div>';
  $('sheet').innerHTML=h;$('modal').classList.add('on')};

/* ---------- Finished stock ---------- */
function fgstock(){
  var C=D.calc,G=(C.fg||[]).filter(function(g){return match(g,'fg')&&(!Q.fp||n(g.places[Q.fp]))}),P=(D.places||[]).map(function(p){return p.Name});
  var tot=G.reduce(function(s,g){return s+g.value},0),pcs=G.reduce(function(s,g){return s+g.onHand},0);
  var h='<div class="grid">'+kpi('Pieces on hand',f(pcs),G.length+' SKU(s)')+kpi('Stock value',money(tot),'at average cost')+kpi('Places',P.length,P.join(' · '))+'</div>';
  h+=bar('fg',sel('fp',P,'Every place'),btn('+ Pieces in',"pick('Batches',{Date:D.today,Place:'ASEEL store'},'Pieces in (batch)')",1)+btn('Transfer',"pick('FGMoves',{Date:D.today,Type:'Transfer',Qty:1},'Transfer')",1)+btn('Sale from stock',"pick('FGMoves',{Date:D.today,Type:'Sale',Qty:1,FromPlace:'ASEEL store'},'Sale from stock')",1)+btn('Waste',"pick('FGMoves',{Date:D.today,Type:'Waste',Qty:1},'Waste')",1)+btn('Places',"Q.fgv='pl';render()",1));
  if(Q.fgv==='pl'){var L=D.places||[];h+='<h2>Places <button class="btn ghost" onclick="Q.fgv=\'\';render()">Back</button></h2>'+table(['Place','Type','Pieces','Notes'],L.map(function(p){var q=0;(C.fg||[]).forEach(function(g){q+=n(g.places[p.Name])});return ['<b>'+esc(p.Name)+'</b>',esc(p.Type),f(q),esc(p.Notes)]}),[0,0,1,0],L.map(function(p){return "pick('Places',rowOfG('Places','"+js(p.Name)+"'),'Place')"}))+'<div class="actions" style="justify-content:flex-start">'+btn('+ Add place',"pick('Places',{Type:'Store'},'New place')")+'</div>';$('main').innerHTML=h;return}
  h+=table(['SKU','Product','In','Sold','Waste','On hand','Where','Avg cost','Value'],G.map(function(g){return [esc(g.sku),esc(skuLabel(g.sku).split(' · ').slice(1).join(' · ')),f(g.inQty),f(g.sold),f(g.waste),'<b>'+f(g.onHand)+'</b>',Object.keys(g.places).filter(function(p){return n(g.places[p])}).map(function(p){return esc(p)+' '+f(g.places[p])}).join(' · '),money(g.avg),money(g.value)]}),[0,0,1,1,1,1,0,1,1]);
  var B=(D.batches||[]).slice().sort(function(a,b){return a.Date<b.Date?1:-1}).slice(0,30);
  h+='<h2>Batches in</h2>'+table(['Batch','Date','SKU','Qty','Unit cost','Place','Weaver order'],B.map(function(b){return [b.ID,b.Date,esc(b.SKU),f(b.Qty),money(b.UnitCost),esc(b.Place),esc(b.ProductionID)]}),[0,0,0,1,1,0,0],B.map(function(b){return "pick('Batches',rowOfG('Batches','"+b.ID+"'),'Batch "+b.ID+"')"}));
  var M=(D.fGMoves||[]).slice().sort(function(a,b){return a.Date<b.Date?1:-1}).slice(0,40);
  h+='<h2>Moves</h2>'+table(['No.','Date','Type','SKU','Qty','From','To','Order','Reason'],M.map(function(m){return [m.ID,m.Date,tag(m.Type),esc(m.SKU),f(m.Qty),esc(m.FromPlace),esc(m.ToPlace),esc(m.OrderID),esc(m.Reason)]}),[0,0,0,0,1,0,0,0,0],M.map(function(m){return "pick('FGMoves',rowOfG('FGMoves','"+m.ID+"'),'Move "+m.ID+"')"}));
  h+='<div class="note">Finished rugs, by product size and place. A weaver order marked Received with a SKU adds a batch by itself. A sale from stock linked to an order adds the stock cost to that order’s cost of sales when it is delivered. Waste goes to the P&L line Stock waste &amp; write-offs.</div>';
  $('main').innerHTML=h;
}

/* ---------- Journal helpers ---------- */
function J(){return D.calc.journal||[]}
function acctBal(to,from){var b={};J().forEach(function(l){if(to&&l[0]>to)return;if(from&&l[0]<from)return;b[l[2]]=(b[l[2]]||0)+l[3]});return b}
function monthEnd(m){var p=m.split('-'),d=new Date(+p[0],+p[1],0);return m+'-'+('0'+d.getDate()).slice(-2)}

/* ---------- VAT ---------- */
function vat(){
  var V=D.calc.vat,i=Math.max(0,curIdx()),ms=D.calc.months.slice(0,Math.max(i+1,1)),run=0;
  var h='<div class="grid">'+kpi('VAT registered',V.on?'Yes':'No',V.on?'Rate '+pct(V.rate)+(V.incl?' · prices include VAT':' · prices before VAT'):'Turn on in Settings & roles')+'</div>';
  h+=table(['Month','VAT on sales','VAT on costs','Net due','Paid','Balance'],ms.map(function(m,k){var o=V.m.out[k],ip=V.m.inp[k],p=V.m.paid[k];run+=o-ip-p;return [mlabel(m),money(o),money(ip),money(o-ip),money(p),'<b>'+money(run)+'</b>']}),[0,1,1,1,1,1]);
  h+='<div class="note">VAT on sales comes from delivered orders. VAT on costs is the VAT field on cash entries. Record payments to the Tax Authority as a Cash entry in category VAT payment. While VAT registered is No, nothing is split out and the P&L stays as before.</div>';
  $('main').innerHTML=h;
}

/* ---------- Partners & profit sharing ---------- */
function partners(){
  var S=D.calc.partners||{},b=acctBal(D.today),A=D.calc.accounts,profit=0;
  Object.keys(b).forEach(function(k){if(A[k]&&(A[k].type==='I'||A[k].type==='X'))profit-=b[k]});
  var names=Object.keys(S),un=-(b['Capital — Unassigned']||0);
  var h='<div class="grid">'+kpi('Profit to date',money(profit),'all months to today')+names.map(function(p){return kpi(p+' · '+pct(S[p]),money(profit*S[p]),'share of profit to date')}).join('')+'</div>';
  h+=table(['Partner','Share','Capital in','Withdrawn','Profit share','Equity balance'],names.map(function(p){var cap=-(b['Capital — '+p]||0),wd=b['Withdrawals — '+p]||0,ps=profit*S[p];return ['<b>'+esc(p)+'</b>',pct(S[p]),money(cap),money(wd),money(ps),'<b>'+money(cap-wd+ps)+'</b>']}),[0,1,1,1,1,1]);
  if(un)h+='<div class="note" style="color:var(--mocha)">'+money(un)+' of capital has no partner. Open those cash entries and pick the partner.</div>';
  h+='<div class="note">Shares come from Settings → Partners (now '+esc(names.map(function(p){return p+' '+pct(S[p])}).join(', '))+'). Capital and withdrawals are cash entries with a partner. Profit share is profit to date × share, before any decision to pay it out.</div>';
  $('main').innerHTML=h;
}

/* ---------- Balance sheet ---------- */
function bs(){
  var ms=D.calc.months.filter(function(m){return m<=D.today.slice(0,7)}),m=Q.bsm||D.today.slice(0,7),to=m===D.today.slice(0,7)?D.today:monthEnd(m);
  var b=acctBal(to),A=D.calc.accounts,profit=0,sec={A:[],L:[],E:[]};
  Object.keys(b).forEach(function(k){var a=A[k]||{type:'X'},v=b[k];if(Math.abs(v)<0.5)return;
    if(a.type==='I'||a.type==='X'){profit-=v;return}
    if(a.type==='A'&&v<0&&/Weavers|Customers/.test(k)){sec.L.push([/Weavers/.test(k)?'Weavers — owed':'Customer deposits',-v]);return}
    if(a.type==='A')sec.A.push([k,v,a.group]);else if(a.type==='L')sec.L.push([k,-v]);else sec.E.push([k,-v])});
  sec.E.push(['Profit to date',profit]);
  function tot(x){return x.reduce(function(s,r){return s+r[1]},0)}
  var ta=tot(sec.A),tl=tot(sec.L),te=tot(sec.E);
  var h='<div class="bar"><select onchange="Q.bsm=this.value;render()">'+ms.slice().reverse().map(function(x){return '<option value="'+x+'"'+(x===m?' selected':'')+'>As at '+(x===D.today.slice(0,7)?'today':mlabel(x))+'</option>'}).join('')+'</select><div class="sp"></div></div>';
  function blk(t,r){return '<tr class="total"><td>'+t+'</td><td class="n"></td></tr>'+r.map(function(x){return '<tr class="sub"><td>'+esc(x[0])+'</td><td class="n">'+money(x[1])+'</td></tr>'}).join('')}
  h+='<div class="wrap"><table class="tbl pl">'+blk('Assets',sec.A)+'<tr class="grand"><td>Total assets</td><td class="n">'+money(ta)+'</td></tr>'+blk('Liabilities',sec.L)+'<tr class="cost"><td>Total liabilities</td><td class="n">'+money(tl)+'</td></tr>'+blk('Equity',sec.E)+'<tr class="cost"><td>Total equity</td><td class="n">'+money(te)+'</td></tr><tr class="grand"><td>Liabilities + equity</td><td class="n">'+money(tl+te)+'</td></tr></table></div>';
  h+='<div class="note">'+(Math.abs(ta-tl-te)<1?'Balances ✓':'<span class="neg">Out of balance by '+money(ta-tl-te)+'</span>')+'. Built from the journal. Opening bank, cash and InstaPay balances are still '+(n(D.settings.OpeningBank)||n(D.settings.OpeningCash)||n(D.settings.OpeningInstaPay)?'entered':'pending')+'.</div>';
  $('main').innerHTML=h;
}

/* ---------- Journal ---------- */
function journal(){
  var A=D.calc.accounts,acc=Object.keys(A).sort(),ms=D.calc.months.filter(function(m){return m<=D.today.slice(0,7)}).reverse();
  var L=J().filter(function(l){return (!Q.ja||l[2]===Q.ja)&&(!Q.jm||l[0].slice(0,7)===Q.jm)&&match(l,'jr')});
  var h=bar('jr',sel('ja',acc,'Every account')+sel('jm',ms,'Every month')+'<select onchange="Q.jv=this.value;render()"><option value="">Lines</option><option value="tb"'+(Q.jv==='tb'?' selected':'')+'>Trial balance</option></select>','');
  if(Q.jv==='tb'){var b=acctBal(Q.jm?monthEnd(Q.jm):D.today),dr=0,cr=0;h+=table(['Account','Type','Debit','Credit'],acc.filter(function(k){return Math.abs(b[k]||0)>0.004}).map(function(k){var v=b[k];if(v>0)dr+=v;else cr-=v;return [esc(k),{A:'Asset',L:'Liability',E:'Equity',I:'Income',X:'Expense'}[A[k].type],v>0?money(v):'',v<0?money(-v):'']}),[0,0,1,1])+'<div class="note">Totals: debit '+money(dr)+' · credit '+money(cr)+(Math.abs(dr-cr)<1?' ✓':' — out of balance')+'</div>';$('main').innerHTML=h;return}
  var dr=0,cr=0;L.forEach(function(l){if(l[3]>0)dr+=l[3];else cr-=l[3]});
  h+=table(['Date','Ref','Account','Debit','Credit','Memo'],L.slice(-500).reverse().map(function(l){return [l[0],esc(l[1]),esc(l[2]),l[3]>0?money(l[3]):'',l[3]<0?money(-l[3]):'',esc(l[4])]}),[0,0,0,1,1,0]);
  h+='<div class="note">Shown: debit '+money(dr)+' · credit '+money(cr)+'. The journal is written by the app from every order, cash entry, weaver order and stock move. Nothing is typed in here; to correct it, fix or void the entry it came from.</div>';
  $('main').innerHTML=h;
}

/* ---------- Activity & voids ---------- */
function activity(){
  var L=(D.activity||[]).filter(function(a){return match(a,'ac')&&(!Q.aa||a.Action===Q.aa)}).slice(0,300),V=D.voided||[];
  var h=bar('ac',sel('aa',['Add','Edit','Void','Restore','Setting'],'Every action'),'');
  if(V.length)h+='<h2>Voided · '+V.length+'</h2>'+table(['Entry','Table','What','Why','When','By',''],V.map(function(v){return [esc(v.id),esc(v.table),esc(v.label),esc(v.reason),esc(v.at),esc(v.by),'<button class="btn ghost" onclick="event.stopPropagation();restore(\''+v.table+'\',\''+js(v.id)+'\')">Restore</button>']}),[0,0,0,0,0,0,0]);
  h+='<h2>Activity</h2>'+table(['When','Who','Action','Table','Entry','Why','Changes'],L.map(function(a){return [esc(a.At),esc(String(a.User).split('@')[0]),tag(a.Action),esc(a.Table),esc(a.Ref),esc(a.Reason),'<span style="font-size:12px">'+esc(a.Changes)+'</span>']}),[0,0,0,0,0,0,0]);
  h+='<div class="note">Every add, edit, void and restore made in the app is logged here with who and when (from 19 Dec 2026). Edits made straight in the data sheet are not logged.</div>';
  $('main').innerHTML=h;
}

/* ---------- Settings & roles ---------- */
function settings(){
  var R=D.roles||{},S=D.settings,adm=D.role==='admin';
  var h='<div class="grid">'+kpi('Your role',D.role||'—',D.me||'')+'</div>';
  h+='<h2>People &amp; roles</h2>'+table(['Email','Role',''],Object.keys(R).map(function(e){return [esc(e),tag(R[e]),adm?'<button class="btn ghost" onclick="roleEdit(\''+js(e)+'\')">Change</button>':'']}),[0,0,0]);
  if(adm)h+='<div class="actions" style="justify-content:flex-start">'+btn('+ Add person','roleEdit(\'\')')+'</div>';
  h+='<div class="note">admin = everything · finance = cash, P&L adjustments, orders, shipments, promo codes · sales = orders, customer payments, shipments, promo codes, catalog · production = weaver orders, stock, batches, places, catalog · viewer = read only.</div>';
  var keys=[['Partners','Profit sharing (name:percent, …)'],['VATRegistered','VAT registered (Yes / No)'],['VATRate','VAT rate (0.14 = 14%)'],['PricesIncludeVAT','Order prices include VAT (Yes / No)'],['OpeningBank','Opening bank balance'],['OpeningCash','Opening cash balance'],['OpeningInstaPay','Opening InstaPay balance'],['CommissionRate','Sales commission rate']];
  h+='<h2>Settings</h2>'+table(['Setting','Value',''],keys.map(function(k){return [k[1],esc(S[k[0]]===undefined?'':S[k[0]]),adm?'<button class="btn ghost" onclick="setEdit(\''+k[0]+'\',\''+js(k[1])+'\')">Change</button>':'']}),[0,0,0]);
  $('main').innerHTML=h;
}
window.roleEdit=function(e){var R=D.roles||{};$('sheet').innerHTML='<h3>'+(e?'Role for '+esc(e):'Add person')+'</h3><div class="form"><div><label>Google email</label><input id="x_em" value="'+esc(e)+'"'+(e?' readonly':'')+'></div><div><label>Role</label><select id="x_ro">'+D.lists.roles.concat(['remove access']).map(function(r){return '<option'+(R[e]===r?' selected':'')+'>'+r+'</option>'}).join('')+'</select></div></div><div class="actions"><div class="sp"></div><button class="btn ghost" onclick="closeM()">Cancel</button><button class="btn" id="saveBtn" onclick="roleSave()">Save</button></div>';$('modal').classList.add('on')};
window.roleSave=function(){var e=$('x_em').value.trim().toLowerCase(),r=$('x_ro').value,R=Object.assign({},D.roles||{});if(!/@/.test(e)){toast('Enter an email');return}if(r==='remove access')delete R[e];else R[e]=r;setSave('Roles',Object.keys(R).map(function(k){return k+':'+R[k]}).join(', '))};
window.setEdit=function(k,l){$('sheet').innerHTML='<h3>'+esc(l)+'</h3><div class="form"><div class="full"><input id="x_sv" value="'+esc(D.settings[k]===undefined?'':D.settings[k])+'"></div></div><div class="actions"><div class="sp"></div><button class="btn ghost" onclick="closeM()">Cancel</button><button class="btn" id="saveBtn" onclick="setSave(\''+k+'\',$(\'x_sv\').value)">Save</button></div>';$('modal').classList.add('on')};
window.setSave=function(k,v){var b=$('saveBtn');if(b)b.disabled=true;API.run.withSuccessHandler(function(res){setData(res);closeM();toast('Saved');render()}).withFailureHandler(err).settingGet(k,v)};

/* ---------- extra alerts ---------- */
var oAlerts=alerts;
window.alerts=function(){var out=oAlerts();
  var pc=D.cash.filter(function(c){return c.Category==='Customer payment'&&c.Direction==='In'&&c.Checked!=='Yes'}).length;if(pc)out.unshift({tab:'checkpay',fn:"go('checkpay')",txt:pc+' customer payment(s) to check against the bank / InstaPay'});
  (D.shipments||[]).forEach(function(s){if(s.Status==='Returned'||s.Status==='Claim open')out.push({tab:'shipments',fn:"go('shipments')",txt:'Shipment '+s.ID+' — '+s.Status})});
  D.orders.forEach(function(o){if(o.Type==='Custom'&&(o.ProofStatus==='To quote'||!o.ProofStatus)&&o.Status!=='Cancelled')out.push({tab:'custom',fn:"editOrder('"+o.ID+"')",txt:'Custom order '+o.ID+' ('+o.Customer+') to quote'})});
  return out};

/* ---------- side menu ---------- */
var SIDE=[['','Dashboard',[['home','Dashboard']]],['Sales','',[['orders','Orders'],['custom','Custom orders'],['shipments','Shipments'],['customers','Customers'],['checkpay','Payments to check'],['promos','Promo codes'],['commission','Commissions']]],['Production','',[['prod','Weaver orders'],['workshops','Workshop balances'],['weavers','Weavers']]],['Catalog','',[['products','Products'],['designs','Designs']]],['Inventory','',[['fgstock','Finished stock'],['stock','Materials & packaging']]],['Finance','',[['cash','Cash & expenses'],['pl','P&L & budget'],['vat','VAT'],['partners','Partners'],['bs','Balance sheet'],['journal','Journal']]],['Reports','',[['report','Monthly report'],['forecast','Cash forecast'],['margins','Margins']]],['Admin','',[['activity','Activity & voids'],['settings','Settings & roles']]]];
(function(){var st=document.createElement('style');st.textContent='#side{position:fixed;top:0;left:0;bottom:0;width:232px;background:var(--brand);color:#E9E2D3;overflow-y:auto;z-index:30;padding:14px 10px 24px;box-sizing:border-box;transition:transform .2s}#side .sb{display:flex;align-items:center;gap:10px;padding:6px 10px 14px;color:#F2ECE0;text-decoration:none;font-family:Marcellus,Georgia,serif;letter-spacing:.28em;font-size:15px}#side .sb small{display:block;font-size:9px;letter-spacing:.3em;color:var(--gold)}#side h4{margin:14px 10px 4px;font:600 10px/1 Jost,Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#A89F8C}#side a.si{display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:8px;color:#E9E2D3;text-decoration:none;font-size:14px;cursor:pointer}#side a.si:hover{background:rgba(255,255,255,.07)}#side a.si.on{background:rgba(255,255,255,.14);color:#fff;font-weight:600}#side a.si i{font-style:normal;font-size:11px;background:var(--gold);color:var(--brand);border-radius:99px;padding:1px 7px}#side .home{margin-top:14px;border-top:1px solid rgba(255,255,255,.12);padding-top:10px}#sbtn{display:none;position:absolute;top:12px;left:52px;width:34px;height:34px;border:0;border-radius:99px;background:rgba(255,255,255,.1);color:#F2ECE0;cursor:pointer;z-index:6}#sbtn svg{width:18px;height:18px}#sdim{display:none;position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:29}@media(min-width:900px){body{padding-left:232px}}@media(max-width:899px){#side{transform:translateX(-100%)}body.sopen #side{transform:none}body.sopen #sdim{display:block}#sbtn{display:block}}@media print{#side,#sbtn,#sdim{display:none!important}body{padding-left:0!important}}';document.head.appendChild(st);
  var a=document.createElement('aside');a.id='side';document.body.insertBefore(a,document.body.firstChild);
  var d=document.createElement('div');d.id='sdim';d.onclick=function(){document.body.classList.remove('sopen')};document.body.appendChild(d);
  var b=document.createElement('button');b.id='sbtn';b.title='Menu';b.setAttribute('aria-label','Menu');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';b.onclick=function(){document.body.classList.toggle('sopen')};var hd=document.querySelector('header');if(hd)hd.appendChild(b);})();
function sideBadges(){var o={};if(!D)return o;try{var C=D.calc;
  var open=D.orders.filter(function(x){return ['Confirmed','In production','Ready'].indexOf(x.Status)>=0}).length;if(open)o.orders=open;
  var cu=D.orders.filter(function(x){return x.Type==='Custom'&&x.Status!=='Cancelled'&&(!x.ProofStatus||x.ProofStatus==='To quote'||x.ProofStatus==='Proof sent')}).length;if(cu)o.custom=cu;
  var pc=D.cash.filter(function(c){return c.Category==='Customer payment'&&c.Direction==='In'&&c.Checked!=='Yes'}).length;if(pc)o.checkpay=pc;
  var sh=(D.shipments||[]).filter(function(x){return ['Booked','Picked up','On its way','Returned','Claim open'].indexOf(x.Status)>=0}).length;if(sh)o.shipments=sh;
  var wp=D.production.filter(function(x){return ['Ordered','Weaving'].indexOf(x.Status)>=0}).length;if(wp)o.prod=wp;
  var low=C.materials.filter(function(m){return m.low&&m.inQty>0}).length;if(low)o.stock=low;
  var vd=(D.voided||[]).length;if(vd)o.activity=vd;}catch(e){}return o}
function sideRender(){var s=$('side');if(!s)return;var bd=sideBadges();
  s.innerHTML='<a class="sb" href="./"><span>ASEEL<small>STUDIO</small></span></a>'+SIDE.map(function(g){return (g[0]?'<h4>'+g[0]+'</h4>':'')+g[2].map(function(t){return '<a class="si'+(TAB===t[0]?' on':'')+'" onclick="document.body.classList.remove(\'sopen\');go(\''+t[0]+'\')"><span>'+esc(t[1])+'</span>'+(bd[t[0]]?'<i>'+bd[t[0]]+'</i>':'')+'</a>'}).join('')}).join('')+'<div class="home"><a class="si" href="./"><span>← Launcher</span></a></div>'}
var oNav=nav;window.nav=function(){oNav();sideRender()};
window.setData=(function(o){return function(s){o(s);sideRender()}})(setData);
/* ---------- start ---------- */
window.addEventListener('hashchange',function(){var h=location.hash.slice(1);if(h!==TAB&&TABS.some(function(t){return t[0]===h})){TAB=h;render();window.scrollTo(0,0)}});
(function(){var h=location.hash.slice(1);if(h==='quick'){window.__quick=true;h='home'}if(TABS.some(function(t){return t[0]===h}))TAB=h})();
nav();startAuth();
})();

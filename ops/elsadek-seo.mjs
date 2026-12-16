const origin='https://elsadek.mansoura.city';
const verify="<meta name=\"google-site-verification\" content=\"9UNYYOnZtRhrn2a0QrIPAjgK2gk0QNe3H86WIO-j1t0\" />";
const loader="<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TGTWLZRL');</script>";
const fallback="<noscript><iframe src=\"https://www.googletagmanager.com/ns.html?id=GTM-TGTWLZRL\" height=\"0\" width=\"0\" style=\"display:none;visibility:hidden\"></iframe></noscript>";
const events="<script>\n(function(){\n  function track(event){ (window.dataLayer=window.dataLayer||[]).push({event}); }\n  document.addEventListener('click',function(e){\n    const link=e.target.closest('a[href]');\n    if(!link)return;\n    if(link.protocol==='tel:')track('phone_click');\n    else if(['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(link.hostname))track('whatsapp_click');\n    else if(['elsadek-alumetal-studio.pages.dev','elsadek-studio.mansoura.city'].includes(link.hostname))track('studio_3d_click');\n    else if(/planner.*\\.pdf$/i.test(link.pathname))track('kitchen_planner_download');\n  },true);\n  document.addEventListener('submit',function(e){\n    if(e.target.id==='request-3d-form' && e.target.checkValidity())track('lead_form_submit');\n  },true);\n})();\n</script>";

const pages={
  "/": [
    "الصادق للألوميتال في المنصورة | مطابخ وشبابيك وأبواب",
    "تصميم وتنفيذ مطابخ ألوميتال وشبابيك وأبواب UPVC وصيانة المطابخ في المنصورة والدقهلية. شاهد أعمال الصادق واطلب معاينة وتصميمًا ثلاثي الأبعاد قبل التنفيذ."
  ],
  "/kitchens/": [
    "مطابخ ألوميتال بالمنصورة وتصميم 3D | الصادق للألوميتال",
    "قارن بين مطابخ الكلادينج والدبل فايبر وشيت الألومنيوم، وشاهد صور مطابخ نفذناها في المنصورة. اطلب تصميمًا ثلاثي الأبعاد يناسب مقاسات مطبخك."
  ],
  "/windows-doors/": [
    "شبابيك وأبواب ألوميتال وUPVC في المنصورة | الصادق",
    "قارن بين قطاعات PS وجامبو وشريف وقطاعات UPVC للشبابيك والأبواب من حيث العزل والاستخدام. شاهد نماذج التنفيذ واطلب معاينة في المنصورة والدقهلية."
  ],
  "/maintenance-mansoura/": [
    "صيانة ونقل وفك وتركيب المطابخ بالمنصورة | الصادق",
    "صيانة مطابخ الألوميتال في المنصورة وتعديل الضلف والواجهات وفك المطبخ ونقله وتركيبه في مكان جديد. أرسل تفاصيل المشكلة لطلب معاينة من الصادق."
  ],
  "/commercial-fitout/": [
    "تجهيز صيدليات وعيادات ومحلات بالمنصورة | الصادق للألوميتال",
    "تجهيز الصيدليات والعيادات والمعامل والمحلات بوحدات ألوميتال حسب المساحة، من فاترينات العرض وأدراج الأدوية إلى دواليب التخزين والأرشفة."
  ],
  "/design-3d/": [
    "تصميم مطبخ 3D وطلب معاينة بالمنصورة | الصادق للألوميتال",
    "أرسل مقاسات مطبخك ومنطقتك والخامات والألوان المفضلة عبر واتساب. راجع توزيع الوحدات في تصميم ثلاثي الأبعاد واطلب التعديلات قبل التصنيع."
  ],
  "/portfolio/": [
    "صور مطابخ وأعمال ألوميتال منفذة بالمنصورة | الصادق",
    "تصفح معرض أعمال الصادق للألوميتال بالصور والفيديو، وشاهد تفاصيل المطابخ المنفذة وتنسيق الخامات والألوان والإضاءة مع نماذج تفاعلية ثلاثية الأبعاد."
  ],
  "/guides/": [
    "دليل خامات المطابخ والشبابيك والأبواب | الصادق للألوميتال",
    "ابدأ بمقارنة الألوميتال وHDF للمطابخ، ثم تعرّف على الفرق بين الكلادينج والفايبر وشيت الألومنيوم، ومتى تختار شبابيك ألوميتال أو UPVC."
  ],
  "/guides/alumetal-vs-hdf/": [
    "مطابخ الألوميتال أم HDF؟ مقارنة الخامات | الصادق",
    "ما الفرق بين الألوميتال وHDF في المطبخ؟ قارن بين الخامتين من حيث تحمل الرطوبة وسهولة التنظيف والصيانة لتختار ما يناسب استخدامك اليومي."
  ],
  "/guides/alumetal-vs-upvc/": [
    "شبابيك ألوميتال أم UPVC؟ مقارنة العزل والقطاعات | الصادق",
    "تعرّف على الفرق بين قطاعات الألومنيوم PS وجامبو وشريف وبين UPVC عند اختيار الأبواب والشبابيك، وكيف يؤثر موقع الغرفة واحتياجك للعزل على القرار."
  ],
  "/guides/cladding-vs-fiber/": [
    "الكلادينج أم الفايبر أم شيت الألومنيوم للمطابخ؟ | الصادق",
    "قارن بين الكلادينج الطري والفايبر وشيت الألومنيوم لواجهات مطبخك. تعرّف على خصائص كل خامة ومتى تختارها قبل الاتفاق على التنفيذ."
  ],
  "/kitchens/colors-2027/": [
    "ألوان مطابخ ألوميتال 2027 بالصور | الصادق للألوميتال",
    "اكتشف ست توليفات لألوان المطابخ في 2027، من الكشمير مع الأوف وايت إلى الزيتوني مع الشامبين والأزرق البترولي مع الرخامي، واختر ما يناسب مطبخك."
  ],
  "/kitchens/small-spaces/": [
    "تصميم مطابخ صغيرة واستغلال مساحات التخزين | الصادق",
    "ست قواعد لتوزيع وحدات المطبخ الصغير واستغلال المساحة المتاحة للتخزين والحركة. شاهد أمثلة واطلب تصميمًا ثلاثي الأبعاد على مقاسات مطبخك."
  ]
};
const facebook='https://www.facebook.com/profile.php?id=100067680054923';
const maps='https://share.google/L92Qo3xPEHVbdcvR9';
const hostLink='<div id="mansoura-host" dir="rtl" style="display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:16px 10px;margin-top:12px;border-top:1px solid #8885;font-size:14px"><a href="'+maps+'" style="text-decoration:underline">شارع مصطفى عبدالرازق، المنصورة، الدقهلية</a><span>استضافة</span><a href="https://mansoura.city/" dir="ltr" aria-label="المنصورة سيتي" style="display:inline-flex;align-items:center;background:#fff;color:#10273c;border-radius:8px;padding:7px 12px;font:bold 18px Arial,sans-serif;text-decoration:none"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#007b77" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85" aria-hidden="true" style="margin-right:6px"><path d="M12 1 23 12 12 23 1 12z M12 7 17 12 12 17 7 12z"/></svg>Mansoura<span style="color:#007b77">.city</span></a></div>';
function optimize(body,path){
  const info=pages[path];
  if(!info)return body;
  const [title,description]=info;
  const url=origin+path;
  const values={description,'og:title':title,'og:description':description,'og:url':url,'twitter:title':title,'twitter:description':description};
  const tags=Object.entries(values).map(([name,value])=>'<meta '+(name.startsWith('og:')?'property':'name')+'="'+name+'" content="'+value+'">').join('');
  body=body.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i,'<title>'+title+'</title>')
    .replace(/<meta\b[^>]*>/gi,m=>Object.hasOwn(values,m.match(/\b(?:name|property)=["']?([\w:-]+)/i)?.[1])?'':m)
    .replace(/<link\b[^>]*\brel=["']?canonical\b[^>]*>/gi,'')
    .replace('</head>',tags+'<link rel="canonical" href="'+url+'"></head>')
    .replace(/(<a\b[^>]*?\bhref=["'])(\/[^"'?#]*)(["'?#])/gi,(m,a,p,b)=>pages[p+'/']?a+p+'/'+b:m);
  if(!body.includes('id="mansoura-host"'))body=body.replace('</footer>',hostLink+'</footer>');
  const businessId=origin+'/#business';
  let hasBusiness=false, providerId=businessId;
  const kinds=new Set();
  const local={
    '@type':'HomeAndConstructionBusiness','@id':businessId,name:'الصادق للألوميتال',url:origin+'/',
    telephone:['+201002012422','+201032540808'],
    address:{'@type':'PostalAddress',streetAddress:'شارع مصطفى عبدالرازق',addressLocality:'المنصورة',addressRegion:'الدقهلية',postalCode:'7661056',addressCountry:'EG'},
    sameAs:[facebook],hasMap:maps,
    priceRange:'مطابخ: 3,200–6,800 ج.م للمتر الطولي تقديريًا',
    image:origin+'/images/kitchens/kitchen-wood-white-led-bar.jpg'
  };
  const visit=node=>{
    if(!node||typeof node!=='object')return;
    if(Array.isArray(node)){node.forEach(visit);return}
    if(node['@graph'])visit(node['@graph']);
    const kind=node['@type'];
    kinds.add(kind);
    if(['LocalBusiness','HomeAndConstructionBusiness','Organization'].includes(kind)){
      hasBusiness=true;
      Object.assign(node,local,{'@id':node['@id']||businessId});
      providerId=node['@id'];
      delete node.geo;
    }
    if(kind==='WebPage'||kind==='CollectionPage')Object.assign(node,{url,name:title,description});
    if(kind==='Article'||kind==='BlogPosting')Object.assign(node,{url,description});
    if(kind==='Service')node.url=url;
    if(kind==='BreadcrumbList')for(const item of node.itemListElement||[]){
      if(typeof item.item==='string'&&item.item.startsWith(origin)&&pages[item.item.slice(origin.length)+'/'])item.item+='/';
    }
  };
  body=body.replace(/(<script\b[^>]*type=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/gi,(m,a,json,b)=>{
    try{const data=JSON.parse(json);visit(data);return a+JSON.stringify(data).replaceAll('<','\\u003c')+b}catch{return m}
  });
  if(!hasBusiness)body=body.replace('</head>','<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...local})+'</script></head>');
  const extra=[];
  const provider={'@id':providerId};
  if(path==='/'&&!kinds.has('WebSite'))extra.push({'@type':'WebSite','@id':origin+'/#website',url,name:local.name,inLanguage:'ar-EG',publisher:provider});
  if(!kinds.has('WebPage')&&!kinds.has('CollectionPage')&&!kinds.has('Article')){
    const kind=['/guides/','/portfolio/'].includes(path)?'CollectionPage':path.split('/').length>3?'Article':'WebPage';
    const entry={'@type':kind,'@id':url+'#webpage',url,name:title,description,inLanguage:'ar-EG',publisher:provider};
    if(kind==='Article'){
      const windowGuide=path==='/guides/alumetal-vs-upvc/';
      const photo=windowGuide?'/images/windows-doors/win-upvc-double-casement-open.jpg':'/images/kitchens/kitchen-white-smoked-glass-washer.jpg';
      const caption=windowGuide?'شباك UPVC مفصلي بضلفتين وسلك من أعمال الصادق':'مطبخ كلادينج أبيض بزجاج فاميه من أعمال الصادق';
      Object.assign(entry,{headline:title,author:provider,image:origin+photo});
      if(!body.includes(photo)&&path.startsWith('/kitchens/')){
        const src=body.match(/<img\b[^>]*\bsrc="(\/images\/kitchens\/[^"]+)"/i)?.[1];
        if(src)entry.image=origin+src;
      }
      if(!body.includes(photo)&&path.startsWith('/guides/')){
        const figure='<figure style="margin:1.5rem auto;max-width:660px"><img src="'+photo+'" alt="'+caption+'" width="660" height="330" style="width:100%;height:auto;max-height:330px;object-fit:cover;border-radius:14px"><figcaption style="font-size:.9rem;margin-top:.4rem">'+caption+'</figcaption></figure>';
        if(body.includes('</article>'))body=body.replace('</article>',figure+'</article>');
        else body=body.replace('</main>',figure+'</main>');
      }
    }
    extra.push(entry);
  }
  const services={'/kitchens/':'تصميم وتنفيذ مطابخ ألوميتال','/design-3d/':'معاينة وتصميم مطابخ ثلاثي الأبعاد','/windows-doors/':'تركيب الشبابيك والأبواب','/maintenance-mansoura/':'صيانة ونقل المطابخ','/commercial-fitout/':'تجهيز الصيدليات والعيادات والمحلات'};
  if(services[path]&&!kinds.has('Service'))extra.push({'@type':'Service','@id':url+'#service',name:services[path],url,description,provider,areaServed:'محافظة الدقهلية، مصر'});
  if(extra.length)body=body.replace('</head>',()=>'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':extra}).replaceAll('<','\\u003c')+'</script></head>');
  return body;
}
export default {
 async fetch(request){
  const {pathname,hostname}=new URL(request.url);
  if(hostname!=='elsadek.mansoura.city')return new Response(null,{status:404});
  if(!['GET','HEAD'].includes(request.method))return fetch(request);
  if(pathname==='/sitemap.xml')return Response.redirect(origin+'/sitemap-index.xml',301);
  const response=await fetch(request);
  const type=response.headers.get('content-type')||'';
  const html=type.includes('text/html');
  if(response.status!==200 || (!html&&!/^\/(robots\.txt|llms\.txt|sitemap[\w-]*\.xml)$/.test(pathname)))return response;
  const headers=new Headers(response.headers);
  for(const key of ['content-length','etag','last-modified','content-encoding','content-md5'])headers.delete(key);
  headers.set('X-Elsadek-SEO','2');
  if(request.method==='HEAD')return new Response(null,{headers});
  let body=(await response.text()).replaceAll('https://elsadek-alumetal-web.pages.dev',origin);
  let status=200;
  if(html){
    const canonical=body.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)/i)?.[1];
    if(canonical===origin+'/' && pathname!=='/' && pathname!=='/index.html'){
      status=404;headers.set('X-Robots-Tag','noindex');
    }else{
      if(canonical && canonical===origin+pathname.slice(0,-1) && pathname.endsWith('/'))
        body=body.replaceAll(canonical+'"',canonical+'/"').replaceAll(canonical+'#',canonical+'/#');
      body=optimize(body,pathname);
      if(!body.includes('google-site-verification'))body=body.replace('</head>',verify+'</head>');
      if(!body.includes('GTM-TGTWLZRL')&&!pathname.startsWith('/warranty')){
        body=body.replace(/<head[^>]*>/i,m=>m+loader).replace(/<body[^>]*>/i,m=>m+fallback).replace('</body>',events+'</body>');
      }
    }
  }
  return new Response(body,{headers,status});
 }
};

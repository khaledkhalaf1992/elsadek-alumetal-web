const origin='https://elsadek.mansoura.city';
const verify="<meta name=\"google-site-verification\" content=\"9UNYYOnZtRhrn2a0QrIPAjgK2gk0QNe3H86WIO-j1t0\" />";
const loader="<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TGTWLZRL');</script>";
const fallback="<noscript><iframe src=\"https://www.googletagmanager.com/ns.html?id=GTM-TGTWLZRL\" height=\"0\" width=\"0\" style=\"display:none;visibility:hidden\"></iframe></noscript>";
const events="<script>\n(function(){\n  function track(event){ (window.dataLayer=window.dataLayer||[]).push({event}); }\n  document.addEventListener('click',function(e){\n    const link=e.target.closest('a[href]');\n    if(!link)return;\n    if(link.protocol==='tel:')track('phone_click');\n    else if(['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(link.hostname))track('whatsapp_click');\n    else if(['elsadek-alumetal-studio.pages.dev','elsadek-studio.mansoura.city'].includes(link.hostname))track('studio_3d_click');\n    else if(/planner.*\\.pdf$/i.test(link.pathname))track('kitchen_planner_download');\n  },true);\n  document.addEventListener('submit',function(e){\n    if(e.target.id==='request-3d-form' && e.target.checkValidity())track('lead_form_submit');\n  },true);\n})();\n</script>";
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
  headers.set('X-Elsadek-SEO','1');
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
      if(!body.includes('google-site-verification'))body=body.replace('</head>',verify+'</head>');
      if(!body.includes('GTM-TGTWLZRL')&&!pathname.startsWith('/warranty')){
        body=body.replace(/<head[^>]*>/i,m=>m+loader).replace(/<body[^>]*>/i,m=>m+fallback).replace('</body>',events+'</body>');
      }
    }
  }
  return new Response(body,{headers,status});
 }
};

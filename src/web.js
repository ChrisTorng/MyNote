export const mainManifest=JSON.stringify({
  id:'/',name:'MyNote',short_name:'MyNote',description:'Private offline-first notes',lang:'en',
  start_url:'/',scope:'/',display:'standalone',display_override:['standalone'],
  background_color:'#1c548c',theme_color:'#111a27',
  icons:[
    {src:'/icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},
    {src:'/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any'}
  ],
  shortcuts:[{
    name:'Quick add note',short_name:'New note',description:'Create a new note immediately',
    url:'/#/new',icons:[{src:'/quick-192.png',sizes:'192x192',type:'image/png'}]
  }]
});
export const quickManifest=JSON.stringify({
  id:'/quick-add',name:'MyNote Quick Add',short_name:'Quick Note',description:'Start writing a note instantly',
  lang:'en',start_url:'/quick-add#/new',scope:'/quick-add',display:'standalone',
  background_color:'#075961',theme_color:'#075961',
  icons:[
    {src:'/quick-192.png',sizes:'192x192',type:'image/png',purpose:'any'},
    {src:'/quick-512.png',sizes:'512x512',type:'image/png',purpose:'any'}
  ]
});
export function svgIcon(quick=false){
 const bg=quick?'#075961':'#1c548c',accent=quick?'#25b99e':'#ffbd55';
 const center=quick?
   '<path d="M138 122v30M123 137h30" stroke="white" stroke-width="9" stroke-linecap="round"/>':
   '<path d="m124 149 4-15 17-17 10 10-17 17-14 5Z" fill="white"/>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192">'+
  '<rect width="192" height="192" rx="37" fill="'+bg+'"/>'+
  '<path d="M58 28h56l31 31v93a12 12 0 0 1-12 12H58a12 12 0 0 1-12-12V40a12 12 0 0 1 12-12Z" fill="#f8fcff"/>'+
  '<path d="M114 28v22a9 9 0 0 0 9 9h22" fill="#bad8ec"/>'+
  '<path d="M66 82h50M66 104h50M66 126h34" stroke="#4b819f" stroke-width="8" stroke-linecap="round"/>'+
  '<circle cx="138" cy="136" r="30" fill="'+bg+'"/><circle cx="138" cy="136" r="24" fill="'+accent+'"/>'+center+'</svg>';
}

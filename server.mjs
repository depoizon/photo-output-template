import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
const page=await readFile(new URL('./index.html',import.meta.url));
const provider=process.env.PHOTO_PROVIDER_URL;
const demo=await readFile(new URL('./demo.webp',import.meta.url),{encoding:'base64'});
function reply(res,status,data){
 res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
 res.end(JSON.stringify(data));
}
createServer(async (req,res)=>{
 if(req.method==='GET'&&req.url==='/'){
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(page);return;
 }
 if(req.method!=='POST'||req.url!=='/api/photo'){reply(res,404,{error:'Halaman tidak ditemukan.'});return;}
 try{
  let body='';
  for await(const chunk of req){
   body+=chunk;
   if(body.length>8192){reply(res,413,{error:'Prompt terlalu panjang.'});return;}
  }
  const {prompt}=JSON.parse(body);
  if(typeof prompt!=='string'||!prompt.trim()||prompt.length>1500){reply(res,400,{error:'Masukkan prompt hingga 1.500 karakter.'});return;}
  if (!provider) { reply(res,200,{image:'data:image/webp;base64,'+demo,demo:true});return; }
  const endpoint = new URL(provider);
  if(endpoint.protocol!=='https:'||endpoint.username||endpoint.password){reply(res,503,{error:'Penyedia harus memakai HTTPS.'});return;}
  const headers={'Content-Type':'application/json'};
  if(process.env.PHOTO_PROVIDER_TOKEN) headers.Authorization='Bearer '+process.env.PHOTO_PROVIDER_TOKEN;
  const response=await fetch(provider,{method:'POST',headers,redirect:'error',body:JSON.stringify({prompt}),signal:AbortSignal.timeout(35000)});
  const {image}=await response.json();
  if(!response.ok||typeof image!=='string'||image.length>12000000||!/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(image)){
   reply(res,502,{error:'Penyedia tidak mengembalikan gambar yang valid.'});return;
  }
  reply(res,200,{image});
 }catch{reply(res,502,{error:'Permintaan foto gagal.'});}
}).listen(Number(process.env.PORT||8080),'127.0.0.1');

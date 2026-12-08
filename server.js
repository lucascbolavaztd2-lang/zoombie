const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {WebSocketServer,WebSocket}=require('ws');
const files={'/':'Noite dos Zumbis — Multiplayer.html','/room-client.js':'room-client.js'};
const server=http.createServer((req,res)=>{const file=files[new URL(req.url,'http://localhost').pathname];if(!file){res.writeHead(404);return res.end();}res.setHeader('Content-Type',file.endsWith('.js')?'application/javascript; charset=utf-8':'text/html; charset=utf-8');fs.createReadStream(path.join(__dirname,file)).on('error',()=>res.destroy()).pipe(res);});
const wss=new WebSocketServer({server,path:'/room',maxPayload:16384});const rooms=new Map();
function send(ws,obj){if(ws.readyState===WebSocket.OPEN&&ws.bufferedAmount<262144)ws.send(JSON.stringify(obj));}
function broadcast(room){const peers=[...room.values()].map(p=>({peer:p.id,kind:'viewer',presence:p.presence,updatedAt:p.updatedAt}));for(const p of room.values())send(p.ws,{type:'peers',peers});}
wss.on('connection',(ws,req)=>{const origin=req.headers.origin;try{if(!origin||new URL(origin).host!==req.headers.host){ws.close(1008,'origin');return;}}catch{ws.close(1008);return;}
const code=new URL(req.url,'http://localhost').searchParams.get('code');if(!/^z-[a-z0-9_.-]{1,30}$/.test(code||'')){ws.close(1008,'invalid_room');return;}
if(!rooms.has(code))rooms.set(code,new Map());const room=rooms.get(code);if(room.size>=3){ws.close(1008,'room_full');return;}
const id=crypto.randomUUID(),p={id,ws,presence:{},updatedAt:Date.now(),last:0};room.set(id,p);ws.alive=true;ws.on('pong',()=>ws.alive=true);send(ws,{type:'welcome',id});broadcast(room);
ws.on('message',raw=>{const now=Date.now();if(now-p.last<35)return;p.last=now;try{const m=JSON.parse(raw);if(m.type!=='presence'||!m.data||typeof m.data!=='object'||Array.isArray(m.data))return;p.presence=m.data;p.updatedAt=now;broadcast(room);}catch{}});
ws.on('error',()=>{});ws.on('close',()=>{room.delete(id);if(!room.size)rooms.delete(code);else broadcast(room);});});
const heartbeat=setInterval(()=>{for(const ws of wss.clients){if(!ws.alive){ws.terminate();continue;}ws.alive=false;ws.ping();}},15000);heartbeat.unref();
server.listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log('Noite dos Zumbis: http://localhost:'+(process.env.PORT||3000)));

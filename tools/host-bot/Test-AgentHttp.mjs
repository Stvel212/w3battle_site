// Actual Windows PowerShell 5 / .NET Framework transport, against a loopback-only server.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';

if(process.platform!=='win32') throw new Error('Run this transport check on Windows with Windows PowerShell 5.1.');
const root=path.dirname(fileURLToPath(import.meta.url)),requests=[];
const server=http.createServer(async(req,res)=>{
  requests.push(req.url);
  if(req.headers.authorization!=='Bearer '+'a'.repeat(64)){res.writeHead(401).end();return;}
  if(req.url.endsWith('/heartbeat')) {
    let text='';for await(const chunk of req) text+=chunk;
    if(JSON.parse(text).status!=='test'){res.writeHead(400).end();return;}
    res.setHeader('Content-Type','application/json');res.end('{"ok":true}');
  } else if(req.url.endsWith('/next')) res.writeHead(302,{Location:'/must-not-follow'}).end();
  else if(req.url.endsWith('/pair')) res.end('x'.repeat(70000));
  else {res.writeHead(200,{'Content-Type':'application/octet-stream','Content-Length':'4'});res.end(Buffer.from([1,2,3,4]));}
});
await fs.mkdir(path.join(root,'.audit'),{recursive:true});
const dir=await fs.mkdtemp(path.join(root,'.audit','http-'));
const quote=s=>"'"+s.replaceAll("'","''")+"'";
try {
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const file=path.join(dir,'check.ps1');
  await fs.writeFile(file,`\uFEFF$ErrorActionPreference='Stop'
. ${quote(path.join(root,'Agent.ps1'))} -LibraryOnly -StateDirectory ${quote(dir)}
$script:Config=@{site='http://127.0.0.1:${server.address().port}'}
$script:Token='a'*64
if(!(Api '/heartbeat' @{status='test'}).ok){throw 'JSON request failed'}
$file=Join-Path ${quote(dir)} 'map.bin'
Api '/jobs/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa/file' $null $file 4
if(([IO.File]::ReadAllBytes($file) -join ',') -ne '1,2,3,4'){throw 'Download failed'}
$blocked=$false;try{Api '/next'}catch{$blocked=$true};if(!$blocked){throw 'Redirect followed'}
$blocked=$false;try{Api '/pair'}catch{$blocked=$true};if(!$blocked){throw 'Oversized JSON accepted'}
$script:Token='b'*64
$blocked=$false;try{Api '/heartbeat' @{status='test'}}catch{$blocked=$true};if(!$blocked){throw 'Wrong token accepted'}
. ${quote(path.join(root,'Bot2Agent.ps1'))} -Action Library
$script:Config=@{site='http://127.0.0.1:${server.address().port}'}
$script:Token='a'*64
if(!(Api '/heartbeat' @{status='test'}).ok){throw 'BOT2 heartbeat failed'}
$blocked=$false;try{Api '/next'}catch{$blocked=$true};if(!$blocked){throw 'BOT2 redirect followed'}
'PASS: Windows PowerShell 5 HTTP JSON, streaming download, bearer authentication, response bounds, redirect rejection.'
`,'utf8');
  const executable=path.join(process.env.WINDIR,'System32','WindowsPowerShell','v1.0','powershell.exe');
  const child=spawn(executable,['-NoProfile','-ExecutionPolicy','Bypass','-File',file],{stdio:'inherit',windowsHide:true});
  const timer=setTimeout(()=>child.kill(),15000);
  try {assert.equal(await new Promise((resolve,reject)=>{child.once('exit',resolve);child.once('error',reject);}),0);}
  finally {clearTimeout(timer);}
  assert.ok(!requests.includes('/must-not-follow'));
  assert.equal(requests[0],'/v1/host-bots/bot1/heartbeat');
  assert.deepEqual(requests.slice(-2),['/v1/host-bots/bot2/heartbeat','/v1/host-bots/bot2/next']);
} finally {await new Promise(resolve=>server.close(resolve));}

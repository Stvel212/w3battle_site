import test from 'node:test';
import assert from 'node:assert/strict';
import {modules} from './web-client-helpers.js';

test('tree refresh does not overlap, pauses in hidden tabs and cleans up after navigation',async()=>{
 const timers=new Map(),window=Object.assign(new EventTarget(),{I18N:{}}),document=Object.assign(new EventTarget(),{hidden:false});
 let timerId=0,observe,disconnected=false,requests=0,complete;
 const c=await modules(['38-community.js'],{window,document,pages:{},app:{},AbortController,
  MutationObserver:class{constructor(fn){observe=fn;}observe(){}disconnect(){disconnected=true;}},
  setTimeout(fn,ms){timers.set(++timerId,{fn,ms});return timerId;},clearTimeout(id){timers.delete(id);}});
 const root={isConnected:true};
 c.get('communityLiveRefresh')(root,()=>{requests++;return new Promise(resolve=>{complete=resolve;});});
 assert.equal([...timers.values()][0].ms,3000);
 const first=[...timers.values()][0].fn();
 window.dispatchEvent(new Event('focus'));window.dispatchEvent(new Event('online'));
 assert.equal(requests,1);complete(true);await first;
 document.hidden=true;document.dispatchEvent(new Event('visibilitychange'));
 assert.equal(timers.size,0);assert.equal(requests,1);
 document.hidden=false;document.dispatchEvent(new Event('visibilitychange'));
 assert.equal(requests,2);complete(false);await new Promise(setImmediate);
 assert.equal([...timers.values()][0].ms,6000);
 const retry=[...timers.values()][0].fn();complete(true);await retry;
 assert.equal([...timers.values()][0].ms,3000);
 root.isConnected=false;observe();assert.equal(disconnected,true);assert.equal(timers.size,0);
 window.dispatchEvent(new Event('focus'));assert.equal(requests,3);
});

import {validate,initial,queue,answer,undo,advance,nextDue,timeline,status,horizon} from './model.mjs';
const $=id=>document.getElementById(id),urls={nist:'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf',unesco:'https://www.unesco.org/en/articles/ai-competency-framework-students'};
let cards,state,active,showFeedback=false;
function node(tag,text){const n=document.createElement(tag);n.textContent=text;return n}
function render(focus=false){const topic=$('topic').value,list=queue(cards,state,topic);active=list[0];$('day').textContent=state.day;$('queue-count').textContent=list.length+' due in selection';$('advance').disabled=state.day===horizon;$('jump').disabled=nextDue(cards,state,topic)===null;$('undo').disabled=!state.undo;
 $('case').hidden=showFeedback||!active;$('empty').hidden=showFeedback||!!active;$('feedback').hidden=!showFeedback;
 if(showFeedback){const f=state.feedback,c=cards.find(x=>x.id===f.id);$('result').textContent=f.matched?'Matches recommended response':'Consider another approach';$('explanation').textContent=c.feedback;$('return-date').textContent='Return on virtual day '+state.records[c.id].due+(state.records[c.id].due>horizon?' (outside this workshop)':'');$('reference').href=urls[c.source];if(focus)$('next').focus()}
 else if(active){$('title').textContent=active.title;$('prompt').textContent=active.prompt;$('options').replaceChildren();active.options.forEach((option,i)=>{const label=node('label',''),radio=document.createElement('input');radio.type='radio';radio.name='choice';radio.value=i;label.append(radio,node('span',option));$('options').append(label)});$('submit').disabled=true;if(focus)$('title').focus()}
 else if(focus)$('advance').focus();
 $('timeline').replaceChildren(...timeline(cards,state,topic).map(x=>{const li=node('li','');li.append(node('span','Day '+x.day),node('strong',x.count),node('span',x.count===1?'card':'cards'));return li}));
 const all=Object.values(state.records);$('counts').textContent=all.reduce((a,r)=>a+r.attempts,0)+' recorded answers · '+all.reduce((a,r)=>a+r.matched,0)+' matches (activity only)';
 const statuses=cards.filter(c=>(topic==='all'||c.topic===topic)&&($('status').value==='all'||status(state.records[c.id],state.day)===$('status').value));
 $('records').replaceChildren(...statuses.map(c=>{const r=state.records[c.id],li=node('li','');li.append(node('strong',c.title),node('span',c.topic+' · stage '+r.stage),node('span',status(r,state.day)+' · day '+r.due));return li}));$('no-records').hidden=!!statuses.length;
}
function announce(s){$('announcement').textContent=s}
async function load(){ $('failure').hidden=true;$('loading').hidden=false;try{const response=await fetch('./cards.json');if(!response.ok)throw Error('Missing catalogue');cards=validate(await response.json());state=initial(cards);showFeedback=false;$('workshop').hidden=false;$('loading').hidden=true;render()}catch{$('loading').hidden=true;$('failure').hidden=false;$('workshop').hidden=true}}
$('retry').addEventListener('click',load);$('answer-form').addEventListener('change',()=>{$('submit').disabled=false});
$('answer-form').addEventListener('submit',e=>{e.preventDefault();const checked=$('answer-form').querySelector('input:checked');if(!checked||!active||showFeedback)return;state=answer(cards,state,active.id,Number(checked.value));showFeedback=true;render(true);announce(state.feedback.matched?'Response matches recommendation.':'Review the explanation.')});
$('next').addEventListener('click',()=>{showFeedback=false;render(true);announce('Next card')});
$('undo').addEventListener('click',()=>{state=undo(state);showFeedback=false;render(true);announce('Last answer undone')});
$('topic').addEventListener('change',()=>{showFeedback=false;render();announce('Topic changed')});$('status').addEventListener('change',()=>{render();announce('Index filter changed')});
function move(day){state=advance(state,day);showFeedback=false;render();announce('Virtual day '+day)}
$('advance').addEventListener('click',()=>move(state.day+1));$('jump').addEventListener('click',()=>{const d=nextDue(cards,state,$('topic').value);if(d!==null)move(d)});
$('reset').addEventListener('click',()=>{state=initial(cards);showFeedback=false;$('topic').value='all';$('status').value='all';render();announce('Cabinet reset')});load();

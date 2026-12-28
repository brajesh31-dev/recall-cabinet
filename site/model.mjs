export const topics=['evidence','privacy','limits'];
export const intervals=[1,3,7,14];
export const horizon=90;
export function validate(cards){
 if(!Array.isArray(cards)||cards.length<1||new Set(cards.map(c=>c.id)).size!==cards.length)throw Error('Card identifiers must be unique');
 for(const c of cards)if(!/^[a-z0-9-]+$/.test(c.id)||!topics.includes(c.topic)||typeof c.title!=='string'||!c.title||typeof c.prompt!=='string'||!Array.isArray(c.options)||c.options.length!==3||new Set(c.options).size!==3||!c.options.every(x=>typeof x==='string'&&x)||!Number.isInteger(c.answer)||c.answer<0||c.answer>2||typeof c.feedback!=='string'||!['nist','unesco'].includes(c.source))throw Error('Invalid card');
 return cards;
}
export function initial(cards){validate(cards);return {day:0,records:Object.fromEntries(cards.map(c=>[c.id,{stage:0,due:0,last:-1,attempts:0,matched:0}])),undo:null}}
const eligible=(cards,topic)=>cards.filter(c=>topic==='all'||c.topic===topic);
export function queue(cards,state,topic='all'){return eligible(cards,topic).filter(c=>state.records[c.id].due<=state.day&&state.records[c.id].last!==state.day).sort((a,b)=>{let x=state.records[a.id],y=state.records[b.id];return x.due-y.due||x.stage-y.stage||(a.id<b.id?-1:1)})}
export function answer(cards,state,id,option){const c=cards.find(x=>x.id===id),r=state.records[id];if(!c||!r||!Number.isInteger(option)||option<0||option>2||r.due>state.day||r.last===state.day)throw Error('Card is not available or answer is invalid');
 const matched=option===c.answer,stage=matched?Math.min(4,r.stage+1):0,delay=matched?intervals[stage-1]:1;
 return {...state,records:{...state.records,[id]:{stage,due:state.day+delay,last:state.day,attempts:r.attempts+1,matched:r.matched+Number(matched)}},undo:{id,previous:r},feedback:{id,matched,delay,option}};
}
export function undo(state){if(!state.undo)return state;return {...state,records:{...state.records,[state.undo.id]:state.undo.previous},undo:null,feedback:null}}
export function advance(state,day){if(!Number.isInteger(day)||day<=state.day||day>horizon)throw Error('Day outside simulation');return {...state,day,undo:null,feedback:null}}
export function nextDue(cards,state,topic='all'){if(queue(cards,state,topic).length)return null;const dates=eligible(cards,topic).map(c=>state.records[c.id].due).filter(d=>d>state.day&&d<=horizon);return dates.length?Math.min(...dates):null}
export function timeline(cards,state,topic='all'){return Array.from({length:Math.min(7,horizon-state.day)+1},(_,i)=>({day:state.day+i,count:i===0?queue(cards,state,topic).length:eligible(cards,topic).filter(c=>state.records[c.id].due===state.day+i).length}))}
export function status(record,day){return record.last===day?'Reviewed today':record.due<=day?'Due':'Scheduled'}

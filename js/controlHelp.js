import { getControlHelp } from './controlHelpData.js';
import { GLOSSARY_ENTRIES } from './glossaryData.js';
import { openGlossary } from './glossary.js';
/** @type {HTMLDialogElement | null} */
let dialog=null;
/** @type {HTMLElement | null} */
let opener=null;
let previousOverflow='';
let activeHelpId='';
let closing=false;
/** @type {null | (()=>void)} */
let handoff=null;
let unbind=()=>{};

/** @param {string} id @param {HTMLElement | null} candidate */
function findOpener(id,candidate) {
  if(candidate?.isConnected)return candidate;
  const replacement=Array.from(document.querySelectorAll('button[data-control-help]')).find(button=>button instanceof HTMLElement&&button.dataset.controlHelp===id);
  return replacement instanceof HTMLElement?replacement:null;
}
/** Opening only renders text. No business action, permission or storage API is called.
 * @param {string} id @param {HTMLElement | null} [trigger]
 */
export function openControlHelp(id,trigger=null) {
  const entry=getControlHelp(id);
  if(!entry||!dialog||dialog.open||closing||document.querySelector('dialog[open], [aria-modal="true"].visible'))return;
  const title=document.getElementById('control-help-title');
  const summary=document.getElementById('control-help-summary');
  const action=document.getElementById('control-help-action');
  const warning=document.getElementById('control-help-warning');
  const description=document.getElementById('control-help-description');
  const examples=document.getElementById('control-help-examples');
  const note=document.getElementById('control-help-note');
  const details=document.getElementById('control-help-details');
  const terms=document.getElementById('control-help-terms');
  if(!title||!summary||!action||!warning||!description||!examples||!note||!(details instanceof HTMLDetailsElement)||!terms)return;
  title.textContent=entry.title;summary.textContent=entry.summary;action.textContent=entry.action;warning.textContent=entry.warning;
  description.textContent=entry.description;note.textContent=entry.note;
  examples.replaceChildren();
  for(const example of entry.examples){const item=document.createElement('li');item.textContent=example;examples.append(item);}
  terms.replaceChildren();
  for(const id of entry.terms){
    const term=GLOSSARY_ENTRIES.find(item=>item.id===id);if(!term)continue;
    const button=document.createElement('button');button.type='button';button.className='btn btn-secondary';button.dataset.helpGlossary=id;button.textContent=term.term;button.setAttribute('aria-haspopup','dialog');terms.append(button);
  }
  details.open=false;
  activeHelpId=entry.id;
  opener=trigger||(document.activeElement instanceof HTMLElement?document.activeElement:null);
  previousOverflow=document.body.style.overflow;
  dialog.showModal();document.body.style.overflow='hidden';dialog.scrollTop=0;
  document.getElementById('control-help-close')?.focus();
}
export function closeControlHelp(){if(dialog?.open){closing=true;dialog.close();}}

/** Install once; delegated triggers survive toolbar/tour redraws. */
export function initControlHelp() {
  const node=document.getElementById('control-help-dialog');
  if(node===dialog)return;
  unbind();closing=false;handoff=null;opener=null;activeHelpId='';
  dialog=node instanceof HTMLDialogElement?node:null;
  if(!dialog)return;
  const current=dialog;
  const closeButton=document.getElementById('control-help-close');
  const onClose=()=>{
    closing=false;document.body.style.overflow=previousOverflow;
    const next=handoff;handoff=null;
    const focus=findOpener(activeHelpId,opener);opener=null;activeHelpId='';
    // Native close events are asynchronous: open the glossary only after cleanup.
    if(next){next();return;}
    focus?.focus({preventScroll:true});
  };
  /** @param {KeyboardEvent} event */
  const onKey=event=>{
    event.stopPropagation();
    if(event.key!=='Tab')return;
    const controls=Array.from(current.querySelectorAll('button, summary, a[href], [tabindex]')).filter(el=>el instanceof HTMLElement&&el.tabIndex>=0&&el.getClientRects().length>0);
    const first=controls[0],last=controls[controls.length-1];
    if(event.shiftKey&&document.activeElement===first&&last instanceof HTMLElement){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last&&first instanceof HTMLElement){event.preventDefault();first.focus();}
  };
  /** @param {MouseEvent} event */
  const onClick=event=>{
    const termButton=event.target instanceof Element?event.target.closest('button[data-help-glossary]'):null;
    if(termButton instanceof HTMLButtonElement&&current.contains(termButton)&&current.open){
      const termId=termButton.dataset.helpGlossary||'';
      if(termId&&!GLOSSARY_ENTRIES.some(term=>term.id===termId))return;
      const id=activeHelpId,origin=opener,scroll=current.scrollTop;
      const details=document.getElementById('control-help-details');
      const expanded=details instanceof HTMLDetailsElement&&details.open;
      const resume=()=>{
        if(dialog!==current||!current.isConnected)return;
        openControlHelp(id,findOpener(id,origin));
        if(!current.open)return;
        if(details instanceof HTMLDetailsElement)details.open=expanded;
        current.scrollTop=scroll;
        const link=Array.from(current.querySelectorAll('button[data-help-glossary]')).find(el=>el instanceof HTMLElement&&el.dataset.helpGlossary===termId);
        if(link instanceof HTMLElement)link.focus({preventScroll:true});
      };
      handoff=()=>{if(!openGlossary(termId,{onReturn:resume}))resume();};
      closeControlHelp();return;
    }
    if(event.target!==current)return;
    const bounds=current.getBoundingClientRect();
    if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)closeControlHelp();
  };
  /** @param {MouseEvent} event */
  const onTrigger=event=>{
    const button=event.target instanceof Element?event.target.closest('button[data-control-help]'):null;
    if(button instanceof HTMLButtonElement)openControlHelp(button.dataset.controlHelp||'',button);
  };
  const onCancel=()=>{closing=true;};
  closeButton?.addEventListener('click',closeControlHelp);
  current.addEventListener('close',onClose);current.addEventListener('cancel',onCancel);current.addEventListener('keydown',onKey);current.addEventListener('click',onClick);
  document.addEventListener('click',onTrigger);
  unbind=()=>{
    handoff=null;
    current.removeEventListener('close',onClose);current.removeEventListener('cancel',onCancel);current.removeEventListener('keydown',onKey);current.removeEventListener('click',onClick);
    closeButton?.removeEventListener('click',closeControlHelp);document.removeEventListener('click',onTrigger);
    if(current.open){current.close();document.body.style.overflow=previousOverflow;}
  };
}

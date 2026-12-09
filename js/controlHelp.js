import { getControlHelp } from './controlHelpData.js';
/** @type {HTMLDialogElement | null} */
let dialog=null;
/** @type {HTMLElement | null} */
let opener=null;
let previousOverflow='';
let activeHelpId='';
let unbind=()=>{};

/** Read-only help: opening never starts an import or export, requests permission or persists data.
 * @param {string} id @param {HTMLElement | null} [trigger]
 */
export function openControlHelp(id,trigger=null) {
  const entry=getControlHelp(id);
  if(!entry||!dialog||dialog.open||document.querySelector('dialog[open], [aria-modal="true"].visible'))return;
  const title=document.getElementById('control-help-title');
  const description=document.getElementById('control-help-description');
  const examples=document.getElementById('control-help-examples');
  const note=document.getElementById('control-help-note');
  if(!title||!description||!examples||!note)return;
  title.textContent=entry.title;description.textContent=entry.description;note.textContent=entry.note;
  examples.replaceChildren();
  for(const example of entry.examples){const item=document.createElement('li');item.textContent=example;examples.append(item);}
  activeHelpId=entry.id;
  opener=trigger||(document.activeElement instanceof HTMLElement?document.activeElement:null);
  previousOverflow=document.body.style.overflow;
  dialog.showModal();document.body.style.overflow='hidden';
  document.getElementById('control-help-close')?.focus();
}
export function closeControlHelp(){dialog?.close();}

/** Install once; delegated buttons also work after a toolbar redraw. */
export function initControlHelp() {
  const node=document.getElementById('control-help-dialog');
  if(node===dialog)return;
  unbind();dialog=node instanceof HTMLDialogElement?node:null;
  if(!dialog)return;
  const current=dialog;
  const closeButton=document.getElementById('control-help-close');
  const onClose=()=>{
    document.body.style.overflow=previousOverflow;
    const fallback=Array.from(document.querySelectorAll('button[data-control-help]')).find(button=>button instanceof HTMLElement&&button.dataset.controlHelp===activeHelpId);
    (opener?.isConnected?opener:fallback instanceof HTMLElement?fallback:null)?.focus({preventScroll:true});
    opener=null;activeHelpId='';
  };
  /** @param {KeyboardEvent} event */
  const onKey=event=>{
    // Keep workspace shortcuts (including undo) out of this read-only dialog.
    event.stopPropagation();
    if(event.key==='Tab'){event.preventDefault();closeButton?.focus();}
  };
  /** @param {MouseEvent} event */
  const onBackdrop=event=>{
    if(event.target!==current)return;
    const bounds=current.getBoundingClientRect();
    if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)closeControlHelp();
  };
  /** @param {MouseEvent} event */
  const onTrigger=event=>{
    const button=event.target instanceof Element?event.target.closest('button[data-control-help]'):null;
    if(button instanceof HTMLButtonElement)openControlHelp(button.dataset.controlHelp||'',button);
  };
  closeButton?.addEventListener('click',closeControlHelp);
  current.addEventListener('close',onClose);current.addEventListener('keydown',onKey);current.addEventListener('click',onBackdrop);
  document.addEventListener('click',onTrigger);
  unbind=()=>{
    if(current.open){current.close();document.body.style.overflow=previousOverflow;}
    closeButton?.removeEventListener('click',closeControlHelp);
    current.removeEventListener('close',onClose);current.removeEventListener('keydown',onKey);current.removeEventListener('click',onBackdrop);
    document.removeEventListener('click',onTrigger);
  };
}

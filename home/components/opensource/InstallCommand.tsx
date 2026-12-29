'use client';
import { useRef, useState } from 'react';
import styles from './OpenSource.module.css';

export default function InstallCommand({command,label,copy,copied,copyFailed}:{
 command:string;label:string;copy:string;copied:string;copyFailed:string;
}) {
 const text=useRef<HTMLElement>(null);
 const [status,setStatus]=useState('');
 async function handleCopy(){
   try { await navigator.clipboard.writeText(command);setStatus(copied); }
   catch {
     if(text.current){
       const selection=window.getSelection();
       const range=document.createRange();range.selectNodeContents(text.current);
       selection?.removeAllRanges();selection?.addRange(range);
     }
     setStatus(copyFailed);
   }
 }
 return <div className={styles.install}>
   <span className={styles.installLabel}>{label}</span>
   <div className={styles.command}><code ref={text}>{command}</code><button type="button" onClick={handleCopy}>{copy}</button></div>
   <span className={styles.copyStatus} role="status">{status}</span>
 </div>;
}

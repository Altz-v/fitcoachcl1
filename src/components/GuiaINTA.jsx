import React, { useEffect, useMemo, useState } from 'react'
import raw from '../data/inta_alimentos.json'
export default function GuiaINTA(){ const [q,setQ]=useState(''); const [open,setOpen]=useState({}); const [factor,setFactor]=useState(1); const data=raw;
  useEffect(()=>{ const o={}; Object.keys(data).forEach(k=>o[k]=true); setOpen(o) },[]);
  const factors=[0.5,1,1.5,2,3];
  return (<div className="space-y-4">
    <div className="rounded-2xl border p-4 dark:border-zinc-800"><div className="flex flex-col md:flex-row md:items-end gap-3 justify-between">
      <div><h2 className="text-lg font-semibold">Guía INTA — Porciones de intercambio</h2>
        <p className="text-sm text-gray-500 dark:text-zinc-400">Busca por alimento o categoría. Cambia el tamaño de porción para ver kcal calculadas.</p></div>
      <div className="flex gap-2 items-center"><label className="text-sm">Tamaño de porción</label>
        <select className="rounded-xl border px-3 py-2 text-sm dark:bg-zinc-900 dark:border-zinc-700" value={factor} onChange={e=>setFactor(Number(e.target.value))}>
          {factors.map(f=>(<option key={f} value={f}>{f}×</option>))}</select></div></div>
      <div className="mt-3"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar alimento o categoría..." className="w-full rounded-xl border px-3 py-2 text-sm dark:bg-zinc-900 dark:border-zinc-700"/></div></div>
    {Object.entries(data).map(([categoria,obj])=>{ const isOpen=open[categoria]; const toggle=()=>setOpen(o=>({...o,[categoria]:!o[categoria]}));
      const items=obj.items.filter(it=>!q||(it.alimento.toLowerCase().includes(q.toLowerCase())||categoria.toLowerCase().includes(q.toLowerCase())));
      return (<div key={categoria} className="rounded-2xl border dark:border-zinc-800 overflow-hidden">
        <button onClick={toggle} className="w-full flex items-center justify-between px-4 py-3 text-left"><div>
          <p className="font-semibold">{categoria}</p><p className="text-xs text-gray-500 dark:text-zinc-400">{obj.kcal_por_porcion} kcal por porción (1×)</p></div>
          <span className="text-sm">{isOpen?'−':'+'}</span></button>
        {isOpen && (<div className="border-t dark:border-zinc-800 px-4 py-3"><ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {items.map((it,i)=>{ const kcalCalc=Math.round(obj.kcal_por_porcion*factor); return (<li key={i} className="rounded-xl border px-3 py-2 text-sm dark:border-zinc-800">
            <p className="font-medium">{it.alimento}</p><p className="text-xs text-gray-500 dark:text-zinc-400">Porción base: {it.gramos_ml} g/ml • {it.medida}</p>
            {it.notas && <p className="text-xs text-gray-500 dark:text-zinc-400">{it.notas}</p>}
            <p className="mt-1 text-xs"><b>{kcalCalc} kcal</b> ({factor}×)</p></li>)})}
          {items.length===0 && <li className="text-sm text-gray-500">No hay coincidencias en esta categoría.</li>}</ul></div>)}
      </div>)})}</div>) }
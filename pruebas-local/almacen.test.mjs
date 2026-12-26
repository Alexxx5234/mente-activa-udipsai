import { test } from 'node:test';
import assert from 'node:assert/strict';
import { solicitarLocal as api, prepararDescarga, CLAVE_DATOS } from '../src/servicios/local/almacen.mjs';
class Storage {
  #map = new Map();
  getItem(k) { return this.#map.get(k) ?? null; }
  setItem(k,v) { this.#map.set(k,String(v)); }
  removeItem(k) { this.#map.delete(k); }
}
globalThis.localStorage = new Storage();
globalThis.sessionStorage = new Storage();
test('acceso fijo, perfiles, resultados, persistencia, respaldo y restauración',async()=>{
  assert.deepEqual(await api('/docente/estado'),{autorizado:false});
  await assert.rejects(api('/docente/perfiles'),/Inicia sesión/);
  await assert.rejects(api('/docente/entrar','POST',{clave:'corta'}),/incorrecta/);
  await api('/docente/entrar','POST',{clave:'Docente123'});
  const p=await api('/docente/perfiles','POST',{nombre:'Ficticio',edad:8,avatar:'zorro'});
  await assert.rejects(api('/docente/perfiles','POST',{nombre:'ficticio'}),/ya existe/);
  await api('/perfiles/'+p.id+'/ajustes','PUT',{sonido:false});
  assert.equal((await api('/perfiles'))[0].ajustes.sonido,false);
  const r={id:'partida1',perfil:p.id,juego:'memorama',nivel:1,modo:'clasico',tema:'dibujos',observacion:'normal',aciertos:4,total:4,primera:4,errores:1,ayudas:0,segundos:50};
  await api('/resultados','POST',r); await api('/resultados','POST',r);
  await assert.rejects(api('/resultados','POST',{...r,id:'incompleta',aciertos:1}),/completas/);
  assert.equal((await api('/resultados?perfil='+p.id)).length,1);
  const respaldo=JSON.parse((await prepararDescarga('/docente/respaldo')).bytes);
  assert.equal(respaldo.perfiles.length,1); assert.equal(respaldo.resultados.length,1);
  assert.equal(JSON.parse(localStorage.getItem(CLAVE_DATOS)).resultados.length,1);
  globalThis.sessionStorage=new Storage();
  assert.equal((await api('/docente/estado')).autorizado,false);
  assert.equal((await api('/resultados?perfil='+p.id)).length,1);
  await assert.rejects(prepararDescarga('/docente/respaldo'),/Inicia sesión/);
  await assert.rejects(api('/docente/entrar','POST',{clave:'Incorrecta'}),/incorrecta/);
  await api('/docente/entrar','POST',{clave:'Docente123'});
  await api('/docente/perfiles/'+p.id,'PUT',{activo:false});
  assert.equal((await api('/perfiles')).length,0);
  await assert.rejects(api('/docente/restaurar','POST',{...respaldo,resultados:[{...respaldo.resultados[0],perfil:'noexiste'}]}),/inválida/);
  await api('/docente/restaurar','POST',respaldo);
  assert.equal((await api('/perfiles')).length,1);
  assert.equal(JSON.parse((await prepararDescarga('/docente/respaldo-previo')).bytes).perfiles[0].activo,false);
  await api('/docente/salir','POST');
  assert.equal((await api('/docente/estado')).autorizado,false);
  // Un navegador nuevo usa la misma clave, pero no comparte datos.
  const navegadorOriginal = localStorage;
  globalThis.localStorage=new Storage();
  globalThis.sessionStorage=new Storage();
  assert.deepEqual(await api('/docente/estado'),{autorizado:false});
  await assert.rejects(api('/docente/entrar','POST',{clave:'OtraClave456'}),/incorrecta/);
  await api('/docente/entrar','POST',{clave:'Docente123'});
  assert.equal((await api('/docente/perfiles')).length,0);
  await assert.rejects(api('/docente/clave','POST',{actual:'Docente123',nueva:'OtraClave456'}),/no encontrada/);
  globalThis.localStorage=navegadorOriginal;
  assert.equal((await api('/docente/perfiles')).length,1);
  await api('/docente/salir','POST');
});

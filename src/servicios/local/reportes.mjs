import ExcelJS from 'exceljs/dist/exceljs.min.js';
import { JUEGOS, NOMBRES } from './modelos.mjs';

// Los indicadores describen el desempeño registrado, no capacidades clínicas.
const etiqueta = (id) => NOMBRES[JUEGOS.indexOf(id)] ?? id;
const habilidades = {
  'imagen-faltante': ['Memoria visual', 'Recordar elementos y reconocer el ausente.'],
  memorama: ['Memoria visual y asociativa', 'Recordar posiciones y encontrar parejas.'],
  'secuencia-mental': ['Memoria secuencial', 'Recordar y reproducir secuencias.'],
  'encuentra-animal': ['Atención selectiva', 'Localizar objetivos entre distractores.'],
  'colores-formas': ['Discriminación y clasificación', 'Agrupar figuras según una regla.'],
  'ordena-historia': ['Organización temporal', 'Ordenar los pasos de una historia.'],
  'codigo-secreto': ['Memoria asociativa', 'Relacionar claves y símbolos.'],
  'detective-visual': ['Observación y discriminación visual', 'Detectar cambios entre escenas.'],
  'rutas-memoria': ['Memoria espacial', 'Recordar y reproducir recorridos.'],
};
const ejercicios = {
  'imagen-faltante': 'Mostrar 2–4 objetos, ocultar uno y pedir que lo identifique; aumentar la cantidad poco a poco.',
  memorama: 'Empezar con pocas parejas; practicar recordar posiciones sin destapar tarjetas adicionales.',
  'secuencia-mental': 'Repetir secuencias cortas de números o sonidos y ampliar un elemento cuando haya estabilidad.',
  'encuentra-animal': 'Buscar un objetivo entre pocos distractores y aumentar gradualmente la cantidad de elementos.',
  'colores-formas': 'Clasificar objetos por un atributo y después combinar forma y color.',
  'ordena-historia': 'Ordenar tres escenas cotidianas y explicar qué ocurre primero, después y al final.',
  'codigo-secreto': 'Practicar correspondencias simples entre símbolos y claves antes de ampliar el código.',
  'detective-visual': 'Comparar dos escenas sencillas y señalar los cambios; ampliar los detalles de forma gradual.',
  'rutas-memoria': 'Reproducir recorridos cortos en una cuadrícula y añadir pasos de manera gradual.',
};
const temas = { dibujos: 'Dibujos', vocales: 'Vocales', numeros: 'Números', matematicas: 'Matemáticas' };
const modos = { clasico: 'Clásico', asociaciones: 'Asociaciones', paso: 'Paso a paso', inverso: 'Inverso' };
const observaciones = { normal: 'Normal', amplia: 'Ampliada', manual: 'Manual', mixta: 'Mixta (cambió durante la partida)' };
const fecha = (r) => new Date(r.fecha);
const sumar = (rs, k) => rs.reduce((a, r) => a + r[k], 0);
const dividir = (a, b) => b ? a / b : null;
const maxNivel = (rs) => rs.length ? Math.max(...rs.map(r => r.nivel)) : null;
const ordenar = (rs) => [...rs].sort((a, b) => a.fecha.localeCompare(b.fecha) || a.id.localeCompare(b.id));
const dias = (rs) => new Set(rs.map(r => r.fecha.slice(0, 10))).size;
const edad = (p) => p.edad ?? 'No indicada';
const porcentaje = (x) => x === null ? 'No disponible' : `${(x * 100).toFixed(1)} %`;
const agrupar = (rs, clave) => {
  const m = new Map();
  for (const r of rs) { const k = clave(r); if (!m.has(k)) m.set(k, []); m.get(k).push(r); }
  return [...m.values()];
};
const claveCondicion = r => JSON.stringify([r.juego, r.nivel, r.tema, r.modo, r.observacion]);
const condiciones = (rs) => agrupar(rs, claveCondicion).sort((a,b) => JUEGOS.indexOf(a[0].juego)-JUEGOS.indexOf(b[0].juego) || a[0].nivel-b[0].nivel || claveCondicion(a[0]).localeCompare(claveCondicion(b[0])));
const metrica = (rs, id) => {
  const total = sumar(rs,'total'), errores = sumar(rs,'errores'), ayudas = sumar(rs,'ayudas');
  const mem = id === 'memorama';
  const numerador = mem ? total : sumar(rs,'primera');
  const denominador = mem ? total + errores : total;
  return { total, errores, ayudas, numerador, denominador, tasa: dividir(numerador, denominador),
    segundos: sumar(rs,'segundos'), sinPistas: rs.filter(r => r.ayudas === 0).length,
    nombre: mem ? 'Parejas correctas / intentos' : 'Primer intento sin ayuda / retos' };
};
const suficientes = (rs, m) => rs.length >= 3 && m.total >= 10 && dias(rs) >= 2;
function interpretar(rs, id) {
  const m = metrica(rs,id);
  if (!rs.length) return 'Sin partidas';
  if (rs.some(r => r.observacion === 'mixta')) return 'Condición variable: observar por separado';
  if (!suficientes(rs,m)) return 'Evidencia insuficiente';
  if (id === 'memorama') return m.ayudas ? 'Revisar eficiencia y uso de pistas' : 'Eficiencia observada (sin pistas registradas)';
  return m.tasa >= .90 ? 'Destacado' : m.tasa >= .75 ? 'Favorable' : m.tasa >= .60 ? 'En desarrollo' : 'Requiere refuerzo';
}
const color = { verde: 'FF285B49', suave: 'FFE8F2EC', claro: 'FFF5F8F6', texto: 'FF243C34', gris: 'FF5B6B63', ambar: 'FFFFEAC5', azul: 'FFE3EDF8' };
const fill = argb => ({type:'pattern',pattern:'solid',fgColor:{argb}});
function encabezado(fila) {
  fila.font = {name:'Calibri',bold:true,color:{argb:'FFFFFFFF'},size:11};
  fila.fill = fill(color.verde); fila.height=32; fila.alignment={vertical:'middle',wrapText:true};
}
function titulo(ws, texto, n) {
  ws.mergeCells(1,1,1,n); ws.getCell('A1').value=texto; encabezado(ws.getRow(1));
  ws.getCell('A1').font={name:'Calibri',bold:true,color:{argb:'FFFFFFFF'},size:16}; ws.getRow(1).height=34;
}
function nota(ws, texto, n) {
  const row=ws.addRow([texto]); ws.mergeCells(row.number,1,row.number,n); row.height=34;
  row.getCell(1).alignment={vertical:'middle',wrapText:true}; row.getCell(1).font={name:'Calibri',italic:true,color:{argb:color.gris},size:11};
}
function hoja(libro,nombre,anchos) {
  const ws=libro.addWorksheet(nombre,{views:[{showGridLines:false}]}); ws.columns=anchos.map(width=>({width}));
  ws.properties.defaultRowHeight=19; ws.pageSetup={orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0}; return ws;
}
function tabla(ws,cab,filas,{porcentajes=[],fechas=[],alt=32,filtrar=true,barras=[]}={}) {
  const h=ws.addRow(cab).number; encabezado(ws.getRow(h));
  for (const values of filas) {
    const row=ws.addRow(values); row.height=alt;
    row.eachCell({includeEmpty:true},(c,i)=>{
      c.font={name:'Calibri',size:11,color:{argb:color.texto}}; c.alignment={vertical:'middle',wrapText:true};
      if ((row.number-h)%2===0) c.fill=fill(color.claro);
      if (porcentajes.includes(i) && typeof c.value==='number') c.numFmt='0.0%';
      if (fechas.includes(i) && c.value instanceof Date) c.numFmt='dd/mm/yyyy hh:mm';
      if (typeof c.value==='number' && !porcentajes.includes(i)) c.numFmt=Number.isInteger(c.value)?'0':'0.0';
      if (typeof c.value==='string' && ['Requiere refuerzo','En desarrollo','Evidencia insuficiente','Destacado','Favorable'].includes(c.value)) {
        c.fill=fill(c.value==='Requiere refuerzo'||c.value==='En desarrollo'?color.ambar:c.value==='Evidencia insuficiente'?color.azul:color.suave); c.font={name:'Calibri',bold:true,color:{argb:color.texto}};
      }
    });
  }
  if(filtrar) ws.autoFilter={from:{row:h,column:1},to:{row:Math.max(h,ws.rowCount),column:cab.length}};
  ws.views=[{state:'frozen',ySplit:h,showGridLines:false}];
  for (const i of barras) if (ws.rowCount>h) {
    const col=ws.getColumn(i).letter;
    ws.addConditionalFormatting({ref:`${col}${h+1}:${col}${ws.rowCount}`,rules:[{type:'dataBar',cfvo:[{type:'num',value:0},{type:'num',value:1}],color:{argb:'FF8EC5AD'},showValue:true,gradient:false}]});
  }
}
function libroNuevo() { const b=new ExcelJS.Workbook(); b.creator='Mente Activa'; b.created=new Date(); return b; }
const cabCond=['Juego','Habilidad observada','Nivel','Tema','Modalidad','Observación','Partidas','Días (UTC)','Retos / parejas','Éxitos de la métrica','Oportunidades','Indicador','Resultado','Errores','Pistas','Partidas sin pistas','Tiempo medio por partida (s)','Interpretación'];
const anchoCond=[30,30,9,16,18,24,12,12,15,15,15,32,17,12,12,16,19,33];
function filaCond(rs) {
  const r=rs[0], m=metrica(rs,r.juego);
  return [etiqueta(r.juego),habilidades[r.juego][0],r.nivel,temas[r.tema],modos[r.modo],observaciones[r.observacion],rs.length,dias(rs),m.total,m.numerador,m.denominador,m.nombre,m.tasa,m.errores,m.ayudas,m.sinPistas,dividir(m.segundos,rs.length),interpretar(rs,r.juego)];
}
function recomendacion(rs) {
  const r=rs[0],m=metrica(rs,r.juego),estado=interpretar(rs,r.juego);
  let accion;
  if(r.observacion==='mixta') accion='Repetir manteniendo constante el tiempo de observación y registrar los apoyos externos.';
  else if(!suficientes(rs,m)) accion='Recoger más evidencia: al menos 3 partidas, 10 retos o parejas y 2 días, en esta misma condición.';
  else if(r.juego==='memorama') accion=(m.ayudas?'Practicar con menos parejas y reducir las pistas gradualmente. ': 'Mantener el nivel y observar la eficiencia en nuevas partidas. ')+ejercicios[r.juego];
  else if(m.tasa>=.90) accion=r.nivel<4?'Si el docente observa estabilidad, probar el siguiente nivel sin retirar apoyos necesarios.':'Mantener el nivel 4 y transferir la habilidad a actividades del aula.';
  else if(m.tasa>=.75) accion='Consolidar el mismo nivel y observar si mantiene el desempeño con autonomía.';
  else accion='Reforzar antes de aumentar dificultad. '+ejercicios[r.juego];
  if(m.ayudas && r.juego!=='memorama') accion+=' Registrar qué apoyo necesita y retirarlo gradualmente si es adecuado.';
  return [etiqueta(r.juego),r.nivel,temas[r.tema],modos[r.modo],observaciones[r.observacion],estado,`${m.numerador}/${m.denominador} (${porcentaje(m.tasa)}); ${rs.length} partidas, ${m.errores} errores, ${m.ayudas} pistas.`,accion,'Repetir en condiciones equivalentes y revisar el indicador en el próximo reporte.'];
}
function historial(libro,rs,perfiles) {
  const ws=hoja(libro,perfiles?'Historial general':'Historial',[...(perfiles?[24,30]:[]),23,30,10,18,16,15,15,17,17,32,15,12,12,18,24,42,40]);
  const cab=[...(perfiles?['Código estudiante','Estudiante']:[]),'Fecha (UTC)','Juego','Nivel','Modalidad','Tema','Retos / parejas','Completados','Primer intento sin ayuda','Intentos de pareja','Indicador','Resultado','Errores','Pistas','Tiempo activo (s)','Observación','Detalle final','ID partida'];
  const filas=ordenar(rs).reverse().map(r=>{const m=metrica([r],r.juego);return [...(perfiles?[r.perfil,perfiles.get(r.perfil)?.nombre??'']:[]),fecha(r),etiqueta(r.juego),r.nivel,modos[r.modo],temas[r.tema],r.total,r.aciertos,r.juego==='memorama'?'No aplica':r.primera,r.juego==='memorama'?m.denominador:'No aplica',m.nombre,m.tasa,r.errores,r.ayudas,r.segundos,observaciones[r.observacion],r.detalle,r.id];});
  tabla(ws,cab,filas,{porcentajes:[11+(perfiles?2:0)],fechas:[1+(perfiles?2:0)],alt:32,barras:[11+(perfiles?2:0)]});
}
function criterios(libro) {
  const ws=hoja(libro,'Criterios',[38,105]); titulo(ws,'CÓMO INTERPRETAR LOS RESULTADOS',2);
  tabla(ws,['Indicador o criterio','Significado y límites'],[
    ['Fuente','Partidas completas guardadas de perfiles registrados. Se excluyen prácticas, invitados y partidas abandonadas. El reporte refleja el historial disponible en la fecha de descarga.'],
    ['Primer intento sin ayuda','Suma de retos resueltos sin errores ni pistas de la plataforma / suma de retos completados. No mide ayuda externa del docente ni respuestas parciales.'],
    ['Memorama','Parejas encontradas / (parejas encontradas + intentos fallidos). La métrica no equivale a autonomía ni es comparable con el primer intento de otros juegos. Revisar pistas aparte.'],
    ['Aciertos finales','Todos los retos de una partida guardada fueron completados, incluso tras errores. Por eso no se usa el 100 % final como indicador de capacidad.'],
    ['Evidencia mínima orientativa','3 partidas completas, 10 retos o parejas y 2 días distintos (UTC), en el mismo juego, nivel, tema, modalidad y observación. No es un criterio psicométrico validado.'],
    ['Rangos internos (excepto Memorama)','90–100 % destacado; 75–<90 % favorable; 60–<75 % en desarrollo; <60 % requiere refuerzo. Aplican solo a condiciones con evidencia mínima. No son notas ni baremos por edad.'],
    ['Condiciones mixtas','Si cambia la observación durante la partida, se informa la tasa descriptiva pero no se asigna categoría ni tendencia.'],
    ['Evolución','Comparación de las dos primeras y dos últimas partidas dentro de una misma condición, sin solapamiento, con al menos cuatro partidas y dos días UTC. Cambio en puntos porcentuales; no demuestra aprendizaje causal.'],
    ['Tiempo activo','Incluye observación y resolución; no representa latencia de respuesta por reto. No se penaliza la lentitud. No comparar tiempos entre tareas o apoyos diferentes.'],
    ['Nivel máximo','Mayor nivel completado, no dominio demostrado. La edad del perfil es la registrada actualmente, no necesariamente la edad en cada partida histórica.'],
    ['Errores y pistas','Son eventos acumulados; pueden repetirse en un mismo reto. Partidas sin pistas no significa independencia de apoyos externos.'],
    ['Sin evidencia','Las celdas vacías indican que el dato no existe o no aplica; no se sustituyen por cero.'],
    ['Reporte grupal','Las tasas agrupadas ponderan por retos o intentos, no por estudiantes. Comparar solo misma edad registrada y condición; no usar para rankings.'],
    ['Uso pedagógico y privacidad','No es prueba psicométrica estandarizada, diagnóstico clínico ni validación de capacidades cognitivas. Complementar con observación docente y otros instrumentos; proteger los datos de los menores.'],
  ],{alt:52,filtrar:false});
}
export async function crearReporte(perfil,resultados) {
  const libro=libroNuevo(), rs=ordenar(resultados), grupos=condiciones(rs);
  const resumen=hoja(libro,'Resumen',[38,32,23,20,20,20,20,20]); titulo(resumen,'MENTE ACTIVA · REPORTE INDIVIDUAL',8);
  resumen.addRows([['Estudiante',perfil.nombre],['Código',perfil.id],['Edad registrada',edad(perfil)],['Generado (UTC)',new Date()],['Partidas completadas',rs.length],['Juegos explorados',new Set(rs.map(r=>r.juego)).size],['Errores',sumar(rs,'errores')],['Pistas',sumar(rs,'ayudas')],['Tiempo activo (min)',sumar(rs,'segundos')/60],['Días con actividad (UTC)',dias(rs)],['Condiciones con evidencia suficiente',grupos.filter(g=>!g.some(r=>r.observacion==='mixta')&&suficientes(g,metrica(g,g[0].juego))).length]]);
  resumen.getCell('B5').numFmt='dd/mm/yyyy hh:mm'; resumen.getCell('B10').numFmt='0.0';
  for(let i=2;i<=12;i++){resumen.getCell(i,1).font={bold:true,color:{argb:color.verde}};resumen.getCell(i,2).fill=fill(color.suave);}
  nota(resumen,'Consulta Habilidades para ver el desempeño por juego, Condiciones para interpretar niveles comparables, Evolución para detectar cambios y Plan docente para decidir qué reforzar.',8);
  tabla(resumen,['Juego','Habilidad','Partidas','Nivel máximo','Errores','Pistas','Tiempo activo (min)','Condiciones evaluables'],JUEGOS.map(id=>{const g=rs.filter(r=>r.juego===id);return [etiqueta(id),habilidades[id][0],g.length,maxNivel(g),sumar(g,'errores'),sumar(g,'ayudas'),sumar(g,'segundos')/60,condiciones(g).filter(x=>!x.some(r=>r.observacion==='mixta')&&suficientes(x,metrica(x,id))).length];}),{alt:36});
  const hab=hoja(libro,'Habilidades',[30,32,42,13,12,16,17,17,33,18,14,14,19,26]); titulo(hab,'PERFIL DE DESEMPEÑO POR JUEGO',14);
  nota(hab,'Barras: resultado descriptivo de las partidas del juego. Pueden mezclar niveles y apoyos; no equivalen a una nota. Memorama tiene un indicador diferente.',14);
  tabla(hab,['Juego','Habilidad observada','Qué ejercita','Partidas','Nivel máximo','Retos / parejas','Éxitos','Oportunidades','Indicador','Resultado','Errores','Pistas','Partidas sin pistas','Cobertura'],JUEGOS.map(id=>{const g=rs.filter(r=>r.juego===id),m=metrica(g,id);return [etiqueta(id),...habilidades[id],g.length,maxNivel(g),m.total,m.numerador,m.denominador,m.nombre,m.tasa,m.errores,m.ayudas,m.sinPistas,g.length?`${condiciones(g).length} condiciones`:'Sin partidas'];}),{porcentajes:[10],barras:[10],alt:45});
  const cond=hoja(libro,'Condiciones',anchoCond); titulo(cond,'EVALUACIÓN POR CONDICIONES COMPARABLES',cabCond.length);
  nota(cond,'Cada fila agrupa únicamente el mismo juego, nivel, tema, modalidad y observación. Los rangos requieren evidencia mínima; Memorama se interpreta aparte.',cabCond.length);
  tabla(cond,cabCond,grupos.map(filaCond),{porcentajes:[13],barras:[13],alt:42});
  if(!grupos.length) nota(cond,'Sin partidas registradas. Completa actividades con el perfil seleccionado para obtener resultados.',cabCond.length);
  const evo=hoja(libro,'Evolución',[30,10,16,18,23,13,28,24,18,18,18,35]); titulo(evo,'EVOLUCIÓN ENTRE PARTIDAS COMPARABLES',12);
  nota(evo,'Se comparan las dos primeras con las dos últimas partidas de cada condición (mínimo 4 partidas y 2 días); no se comparan condiciones mixtas. Barras de 0 a 100 %.',12);
  tabla(evo,['Juego','Nivel','Tema','Modalidad','Observación','Partidas','Indicador','Última partida (UTC)','Primeras 2','Últimas 2','Cambio (pp)','Lectura'],grupos.map(g=>{const r=g[0],s=ordenar(g),m=metrica(g,r.juego),ok=g.length>=4&&dias(g)>=2&&r.observacion!=='mixta';const a=ok?metrica(s.slice(0,2),r.juego).tasa:null,b=ok?metrica(s.slice(-2),r.juego).tasa:null,d=ok?(b-a)*100:null;return [etiqueta(r.juego),r.nivel,temas[r.tema],modos[r.modo],observaciones[r.observacion],g.length,m.nombre,fecha(s.at(-1)),a,b,d,ok?(d>=10?'Aumento observado':d<=-10?'Descenso observado':'Variación menor a 10 pp'):'Evidencia insuficiente o condición mixta'];}),{porcentajes:[9,10],barras:[9,10],fechas:[8],alt:42});
  const plan=hoja(libro,'Plan docente',[30,10,16,18,23,33,45,85,52]); titulo(plan,'RECOMENDACIONES PEDAGÓGICAS',9);
  nota(plan,'Sugerencias automáticas basadas únicamente en los datos disponibles. El docente debe contextualizarlas con su observación y necesidades del estudiante.',9);
  tabla(plan,['Juego','Nivel','Tema','Modalidad','Observación','Interpretación','Evidencia registrada','Acción sugerida','Seguimiento'],[...grupos.map(recomendacion),...JUEGOS.filter(id=>!rs.some(r=>r.juego===id)).map(id=>[etiqueta(id),null,null,null,null,'Sin partidas','Sin evidencia',`Si es apropiado para su edad y necesidades, iniciar con nivel 1. ${ejercicios[id]}`,'Registrar partidas antes de interpretar.'])],{alt:70});
  historial(libro,rs);
  const seg=hoja(libro,'Seguimiento',[20,32,45,55,55,22,45]); titulo(seg,'REGISTRO EDITABLE DEL DOCENTE',7);
  nota(seg,'Completar manualmente. Estas notas quedan en el Excel descargado y no se sincronizan con la plataforma.',7);
  tabla(seg,['Fecha','Juego / habilidad','Contexto y apoyos externos','Observación del docente','Objetivo o actividad de refuerzo','Próxima revisión','Resultado del seguimiento'],Array.from({length:12},()=>['','','','','','','']),{alt:40,filtrar:false});
  criterios(libro);
  return await libro.xlsx.writeBuffer();
}
export async function crearReporteGeneral(perfiles,resultados) {
  const libro=libroNuevo(), rs=ordenar(resultados), mapa=new Map(perfiles.map(p=>[p.id,p]));
  const porPerfil=new Map(perfiles.map(p=>[p.id,[]])); for(const r of rs) porPerfil.get(r.perfil)?.push(r);
  const resumen=hoja(libro,'Resumen general',[25,30,12,15,14,15,15,14,14,20,24,22,23,23]); titulo(resumen,'MENTE ACTIVA · REPORTE GRUPAL',14);
  resumen.addRows([['Generado (UTC)',new Date()],['Perfiles registrados',perfiles.length],['Partidas completadas',rs.length]]); resumen.getCell('B2').numFmt='dd/mm/yyyy hh:mm';
  tabla(resumen,['Código','Estudiante','Edad','Estado','Partidas','Juegos explorados','Nivel máximo','Errores','Pistas','Tiempo activo (s)','Última partida (UTC)','Condiciones evaluables','Condiciones a reforzar','Condiciones con evidencia insuficiente'],perfiles.map(p=>{const g=porPerfil.get(p.id),gs=condiciones(g);return [p.id,p.nombre,edad(p),p.activo?'Activo':'Archivado',g.length,new Set(g.map(r=>r.juego)).size,maxNivel(g),sumar(g,'errores'),sumar(g,'ayudas'),sumar(g,'segundos'),g.length?fecha(g.at(-1)):null,gs.filter(x=>x[0].observacion!=='mixta'&&suficientes(x,metrica(x,x[0].juego))).length,gs.filter(x=>['Requiere refuerzo','En desarrollo'].includes(interpretar(x,x[0].juego))).length,gs.filter(x=>interpretar(x,x[0].juego)==='Evidencia insuficiente'||x[0].observacion==='mixta').length];}),{fechas:[11],alt:40});
  const individual=hoja(libro,'Desempeño individual',[24,30,12,15,...anchoCond]); titulo(individual,'DESEMPEÑO POR ESTUDIANTE Y CONDICIÓN',22);
  nota(individual,'Filtra por estudiante, juego y nivel. No se calcula una nota cognitiva global ni se ordena a los niños por rendimiento.',22);
  tabla(individual,['Código','Estudiante','Edad','Estado',...cabCond],perfiles.flatMap(p=>condiciones(porPerfil.get(p.id)).map(g=>[p.id,p.nombre,edad(p),p.activo?'Activo':'Archivado',...filaCond(g)])),{porcentajes:[17],barras:[17],alt:42});
  const grupo=hoja(libro,'Por edad y condición',[13,30,30,10,16,18,23,15,15,15,16,16,32,18,13,13]); titulo(grupo,'DESEMPEÑO AGRUPADO POR EDAD Y CONDICIÓN',16);
  nota(grupo,'Solo perfiles activos con edad registrada. Se agrupa por edad exacta y condición; tasa descriptiva ponderada por oportunidades. No representa un baremo ni se usa para clasificar estudiantes.',16);
  const agrupados=agrupar(rs.filter(r=>mapa.get(r.perfil)?.activo && mapa.get(r.perfil)?.edad!=null && r.observacion!=='mixta'),r=>JSON.stringify([mapa.get(r.perfil).edad,claveCondicion(r)]));
  tabla(grupo,['Edad','Juego','Habilidad','Nivel','Tema','Modalidad','Observación','Estudiantes','Partidas','Retos / parejas','Éxitos','Oportunidades','Indicador','Resultado','Errores','Pistas'],agrupados.map(g=>{const r=g[0],m=metrica(g,r.juego);return [edad(mapa.get(r.perfil)),etiqueta(r.juego),habilidades[r.juego][0],r.nivel,temas[r.tema],modos[r.modo],observaciones[r.observacion],new Set(g.map(x=>x.perfil)).size,g.length,m.total,m.numerador,m.denominador,m.nombre,m.tasa,m.errores,m.ayudas];}),{porcentajes:[14],barras:[14],alt:42});
  const plan=hoja(libro,'Plan de refuerzo',[24,30,12,15,30,10,16,18,23,33,45,85,52]); titulo(plan,'ACCIONES DE SEGUIMIENTO POR ESTUDIANTE',13);
  nota(plan,'Incluye condiciones con evidencia disponible y estudiantes sin partidas. Las acciones orientan el trabajo del encargado; no diagnostican dificultades.',13);
  tabla(plan,['Código','Estudiante','Edad','Estado','Juego','Nivel','Tema','Modalidad','Observación','Interpretación','Evidencia registrada','Acción sugerida','Seguimiento'],perfiles.flatMap(p=>{const g=condiciones(porPerfil.get(p.id)),pref=[p.id,p.nombre,edad(p),p.activo?'Activo':'Archivado'];return g.length?g.map(x=>[...pref,...recomendacion(x)]):[[...pref,'Sin actividades',null,null,null,null,'Sin partidas','Sin evidencia','Seleccionar un juego apropiado e iniciar con nivel 1.','Registrar partidas antes de interpretar.']];}),{alt:70});
  historial(libro,rs,mapa); criterios(libro);
  return await libro.xlsx.writeBuffer();
}

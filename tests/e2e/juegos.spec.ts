import { test, expect } from '@playwright/test';
import { JUEGOS } from '../../src/datos/catalogo';
test('catálogo permite acceder a los nueve juegos', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.tarjeta-juego')).toHaveCount(9);
  await expect(page.locator('.pagina-inicio .paginador')).toHaveCount(0);
  for (const edad of ['3–5 años', '6–8 años', '9–12 años']) {
    await page.getByRole('button', { name: edad, exact: true }).click();
    await expect(page.locator('.tarjeta-juego')).toHaveCount(3);
  }
});
for (const juego of JUEGOS)
  test(juego.nombre + ': inicia partida y abre ajustes', async ({ page }) => {
    await page.goto('/#/jugar/' + juego.id);
    await page.getByRole('button', { name: 'Empezar', exact: true }).click();
    await expect(page.locator('.panel-partida')).toBeVisible();
    await page.getByRole('button', { name: 'Ajustes', exact: true }).click();
    await expect(page.getByRole('dialog', { name: 'Configuración' })).toBeVisible();
    await expect(page.locator('.zona-tablero')).toHaveAttribute('aria-hidden', 'true');
    await page.getByRole('button', { name: 'Cerrar', exact: true }).click();
    await expect(page.locator('.zona-tablero')).not.toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

test('el menú conserva el rango y muestra el catálogo continuo', async ({ page }) => {
  await page.goto('/#/');
  for (const edad of ['3–5 años', '6–8 años', '9–12 años']) {
    await page.getByRole('button', { name: edad, exact: true }).click();
    await page.locator('.tarjeta-juego').first().click();
    await page.getByRole('button', { name: 'Empezar', exact: true }).click();
    await page.getByRole('button', { name: 'Menú', exact: true }).click();
    await page.getByRole('button', { name: 'Salir al menú', exact: true }).click();
    await expect(page.getByRole('button', { name: edad, exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(page.locator('.tarjeta-juego')).toHaveCount(3);
  }
  await page.getByRole('button', { name: 'Todos', exact: true }).click();
  await expect(page.locator('.tarjeta-juego')).toHaveCount(9);
  await expect(page.locator('.pagina-inicio .paginador')).toHaveCount(0);
  await page.locator('.tarjeta-juego').last().click();
  await page.getByRole('button', { name: 'Menú', exact: true }).click();
  await expect(page.locator('.tarjeta-juego')).toHaveCount(9);
});

test('tema y niveles cambian; tablero de cinco opciones centrado', async ({ page }) => {
  await page.goto('/#/jugar/encuentra-animal');
  await page.getByLabel('Tema', { exact: true }).selectOption('matematicas');
  const nivel4 = page.locator('.elegir-nivel button').nth(3);
  await expect(nivel4).toContainText('5 elementos matemáticos');
  await nivel4.click();
  await page.getByRole('button', { name: 'Empezar', exact: true }).click();
  await expect(page.locator('.tablero-animales .ficha')).toHaveCount(5);
  const rects = await page.locator('.tablero-animales .ficha').evaluateAll((items) =>
    items.map((x) => {
      const r = x.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width };
    }),
  );
  const fila1 = rects.filter((r) => Math.abs(r.y - rects[0].y) < 2);
  const fila2 = rects.filter((r) => Math.abs(r.y - rects[0].y) >= 2);
  expect(fila1).toHaveLength(3);
  expect(fila2).toHaveLength(2);
  const centro = (r: typeof rects) => (r[0].x + r.at(-1)!.x + r.at(-1)!.width) / 2;
  expect(Math.abs(centro(fila1) - centro(fila2))).toBeLessThan(2);
});

test('estudiante recibe feedback y aplausos personalizados', async ({
  page,
}, testInfo) => {
  const nombre = 'Prueba ' + testInfo.project.name;
  // Captura el texto que se envía a la voz instalada y observa la reproducción real.
  await page.addInitScript(() => {
    const capturas = {
      voz: [] as string[],
      audio: [] as string[],
      reproducidos: [] as string[],
    };
    Object.defineProperty(window, 'pruebaAudio', { value: capturas });
    if (window.speechSynthesis) {
      window.speechSynthesis.speak = (u) => {
        capturas.voz.push(u.text);
        setTimeout(() => u.onend?.(new Event('end') as SpeechSynthesisEvent), 20);
      };
      window.speechSynthesis.cancel = () => {};
    }
    const reproducir = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      capturas.audio.push(this.src);
      return reproducir.call(this).then(() => {
        capturas.reproducidos.push(this.src);
      });
    };
  });
  await page.goto('/#/docente');
  await expect(page.getByRole('heading', { name: 'Panel docente' })).toBeVisible();
  await expect(page.locator('input[type=password]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Nuevo perfil' }).click();
  await page.getByLabel('Apodo').fill(nombre);
  await page.getByRole('button', { name: 'Guardar perfil' }).click();
  await expect(
    page.locator('.perfil-nombre').filter({ hasText: nombre }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Juegos', exact: true }).click();
  await page.getByRole('button', { name: /Elegir perfil/ }).click();
  await page.getByRole('button', { name: nombre, exact: true }).click();
  await page.getByRole('button', { name: '3–5 años' }).click();
  await page
    .locator('.tarjeta-juego')
    .filter({ hasText: 'Encuentra el elemento' })
    .click();
  await page.getByRole('button', { name: 'Empezar' }).click();
  const opciones = page.locator('.tablero-animales .ficha');
  await expect(opciones).toHaveCount(2);
  for (let ronda = 0; ronda < 3; ronda++) {
    const modelo = (await page.locator('.modelo-animal strong').textContent())!;
    if (ronda === 0) {
      await opciones.filter({ hasNotText: modelo }).click();
      await page.getByRole('button', { name: 'Comprobar' }).click();
      await expect(page.locator('.panel-partida')).toHaveAttribute(
        'data-evaluacion',
        'incorrecta',
      );
      await expect(
        page.locator('.ficha[aria-pressed=true] .marca-elegida svg'),
      ).toBeVisible();
    }
    await opciones.filter({ hasText: modelo }).click();
    await page.getByRole('button', { name: 'Comprobar' }).click();
    await expect(page.locator('.panel-partida')).toHaveAttribute(
      'data-evaluacion',
      'correcta',
    );
    await expect(page.locator('.puntos-progreso .completo')).toHaveCount(ronda + 1);
    await page
      .getByRole('button', { name: ronda === 2 ? 'Ver resultado' : 'Siguiente ronda' })
      .click();
  }
  await expect(page.locator('.estado-guardado')).toHaveText(/Guardado/);
  await expect(page.locator('.resultado-partida')).toContainText(nombre);
  const capturas = await page.evaluate(() => Reflect.get(window, 'pruebaAudio'));
  expect(
    capturas.voz.some((texto: string) =>
      texto.includes('¡Excelente trabajo, ' + nombre + '!'),
    ),
  ).toBe(true);
  for (const nombre of ['error', 'acierto', 'aplausos'])
    expect(
      capturas.audio.some((url: string) => url.endsWith('/' + nombre + '.wav')),
    ).toBe(true);
  await expect
    .poll(async () =>
      page.evaluate(() =>
        Reflect.get(window, 'pruebaAudio').reproducidos.some((url: string) =>
          url.endsWith('/aplausos.wav'),
        ),
      ),
    )
    .toBe(true);
  await page.getByRole('button', { name: 'Menú', exact: true }).last().click();
  await expect(page.getByRole('button', { name: '3–5 años' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});


test('escuchar no abre un modal y ¿Cómo jugar? sí', async ({ page }) => {
  await page.goto('/#/jugar/imagen-faltante');
  await page.getByRole('button', { name: 'Escuchar instrucciones' }).click();
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await page.getByLabel('Tema', { exact: true }).selectOption('matematicas');
  await expect(page.locator('.instruccion-breve')).toContainText('elementos');
  await page.getByRole('button', { name: '¿Cómo jugar?', exact: true }).click();
  await expect(page.getByRole('dialog', { name: '¿Cómo jugar?' })).toBeVisible();
  await page.getByRole('button', { name: 'Cerrar', exact: true }).click();
  await page.getByRole('button', { name: 'Elegir nivel · 1', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Elegir nivel' })).toBeVisible();
});

test('guía docente explica reportes y uso sin paginación', async ({ page }) => {
  await page.goto('/#/guia');
  await expect(page.getByRole('heading', { name: 'Guía para el docente' })).toBeVisible();
  await expect(page.locator('.guia-paso')).toHaveCount(8);
  await expect(page.getByText('Generar y descargar reportes Excel')).toBeVisible();
  await expect(page.locator('.pagina-guia .paginador')).toHaveCount(0);
  await expect(page.locator('.guia-paso ul')).toHaveCount(8);
  await page.getByRole('button', { name: 'Abrir ajustes' }).click();
  await expect(page.getByRole('dialog', { name: 'Configuración' })).toBeVisible();
});

test('perfiles persisten tras recargar y se descargan Excel y JSON', async ({ page }) => {
  await page.goto('/#/docente');
  await expect(page.getByRole('heading', { name: 'Panel docente' })).toBeVisible();
  await expect(page.locator('input[type=password]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Nuevo perfil' }).click();
  await page.getByLabel('Apodo').fill('Estudiante ficticio');
  await page.getByRole('button', { name: 'Guardar perfil' }).click();
  await page.reload();
  await expect(page.getByText('Estudiante ficticio', { exact: true })).toBeVisible();
  for (const nombre of ['Excel general', 'Descargar reporte de Estudiante ficticio']) {
    const [descarga] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: nombre, exact: true }).click(),
    ]);
    expect(descarga.suggestedFilename()).toMatch(/\.xlsx$/);
    expect(await descarga.failure()).toBeNull();
  }
  await page.getByRole('button', { name: 'Datos y seguridad' }).click();
  const [respaldo] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Descargar respaldo', exact: true }).click(),
  ]);
  expect(respaldo.suggestedFilename()).toBe('Respaldo_Mente_Activa.json');
});

for (const juego of JUEGOS)
  test(juego.nombre + ': instrucciones detalladas', async ({ page }) => {
    await page.goto('/#/jugar/' + juego.id);
    await page.getByRole('button', { name: '¿Cómo jugar?', exact: true }).click();
    const dialogo = page.getByRole('dialog', { name: '¿Cómo jugar?' });
    await expect(dialogo).toBeVisible();
    expect(await dialogo.locator('ol li').count()).toBeGreaterThanOrEqual(4);
  });

test('las nueve portadas nuevas son distintas y cargan en el catálogo y al preparar el juego', async ({ page }) => {
  await page.goto('/');
  const portadas = page.locator('.tarjeta-juego .imagen-portada');
  await expect(portadas).toHaveCount(JUEGOS.length);
  await expect.poll(async () => portadas.evaluateAll(imagenes => imagenes.every(elemento => {
    const imagen = elemento as HTMLImageElement;
    return imagen.complete && imagen.naturalWidth === 560 && imagen.naturalHeight === 315;
  }))).toBe(true);
  const fuentes = await portadas.evaluateAll(imagenes => imagenes.map(elemento => (elemento as HTMLImageElement).src));
  expect(new Set(fuentes).size).toBe(JUEGOS.length);
  for (const juego of JUEGOS) {
    await page.goto('/#/jugar/' + juego.id);
    const imagen = page.locator('.presentacion-juego .imagen-portada');
    await expect.poll(() => imagen.evaluate(elemento => new URL((elemento as HTMLImageElement).src).pathname)).toBe('/portadas/' + juego.id + '.webp');
    await expect.poll(() => imagen.evaluate(elemento => (elemento as HTMLImageElement).naturalWidth)).toBe(560);
  }
});

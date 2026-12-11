{
  // Portada: la luna mueve el límite entre el día y la noche.
  const portada = document.querySelector('.portada');
  const luna = document.getElementById('luna');
  const pintar = () => {
    portada.style.setProperty('--x', `${luna.value}%`);
    luna.setAttribute('aria-valuetext', `${100 - luna.value}% en modo oscuro`);
  };
  let anochecer = 0;
  const detener = () => cancelAnimationFrame(anochecer);
  luna.addEventListener('input', () => { detener(); pintar(); });
  luna.addEventListener('pointerdown', detener);
  luna.addEventListener('keydown', detener);

  // Al entrar anochece una vez, de derecha a izquierda.
  const final = 46;
  luna.value = final;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && document.visibilityState === 'visible') {
    const inicio = performance.now();
    luna.step = 'any';
    const paso = (ahora) => {
      const t = Math.min(1, Math.max(0, (ahora - inicio) / 1400));
      luna.value = 100 + (final - 100) * (1 - (1 - t) ** 3);
      pintar();
      if (t < 1) anochecer = requestAnimationFrame(paso);
      else { luna.step = 1; luna.value = final; pintar(); }
    };
    luna.addEventListener('keydown', () => { luna.step = 1; });
    anochecer = requestAnimationFrame(paso);
  }
  pintar();

  // Ajustes: cambian la tienda de ejemplo.
  const popup = document.getElementById('popup');
  const tienda = document.getElementById('tienda');
  const sistema = matchMedia('(prefers-color-scheme: dark)');
  const aplicar = () => {
    const { tema, tono, banners, fotos } = popup.elements;
    const oscuro = tema.value === 'oscuro' || (tema.value === 'sistema' && sistema.matches);
    tienda.dataset.luz = oscuro ? 'oscuro' : 'claro';
    tienda.dataset.tono = tono.value;
    tienda.dataset.banners = banners.value;
    tienda.style.setProperty('--foto', 1 - fotos.value / 100);
    document.getElementById('fotos-valor').textContent = `${fotos.value}%`;
  };
  popup.addEventListener('input', aplicar);
  popup.addEventListener('submit', (e) => e.preventDefault());
  sistema.addEventListener('change', aplicar);
  aplicar();
}

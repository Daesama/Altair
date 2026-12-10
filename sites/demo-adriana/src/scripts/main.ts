/**
 * Adriana Mancera: movimiento sencillo y pausado.
 * - Entrada del hero (foto que se asienta y textos que suben).
 * - Aparición suave de bloques al hacer scroll.
 * - Formulario que arma el mensaje de WhatsApp y vista ampliada de la galería.
 * Los hover de fotos y botones van en CSS.
 */
import type { Motion } from '@altair/core/motion';
import { waLink } from '@altair/core/whatsapp';
import { negocio, mensajeWa } from '../../site.config';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

export function runPage(motion: Motion): void {
  formulario();
  galeria();

  const { gsap, reduced } = motion;
  if (reduced) return;

  gsap.from('.hero-foto img', { scale: 1.12, duration: 2.2, ease: 'power2.out' });
  gsap.fromTo('[data-h]', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.1, delay: 0.15 });

  $$('[data-up]').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 36 }, {
      opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
}

function formulario(): void {
  const form = $<HTMLFormElement>('[data-form]');
  if (!form) return;
  const resumen = $('[data-resumen]', form)!;
  const btnWa = $<HTMLAnchorElement>('[data-wa]', form)!;
  const aviso = $('[data-aviso]', form)!;
  const fecha = $<HTMLInputElement>('[data-fecha]', form)!;

  const hoy = new Date();
  const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  fecha.min = iso(hoy);

  const fechaLarga = (v: string) => {
    const [a, m, d] = v.split('-').map(Number);
    return new Date(a, m - 1, d).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  const armar = () => {
    const elegidos = $$<HTMLInputElement>('input[name="servicio"]:checked', form).map((i) => i.value);
    const nota = ($<HTMLInputElement>('input[name="nota"]', form)!.value || '').trim();
    let f = fecha.value;
    aviso.textContent = '';
    if (f) {
      const [a, m, d] = f.split('-').map(Number);
      const dia = new Date(a, m - 1, d);
      if (f < fecha.min) { aviso.textContent = 'Elige una fecha desde hoy.'; f = ''; }
      else if (dia.getDay() === 0) { aviso.textContent = 'Los domingos el salón está cerrado. Elige otro día.'; f = ''; }
    }
    const msg = mensajeWa(elegidos, f ? fechaLarga(f) : undefined, nota || undefined);
    resumen.textContent = msg;
    btnWa.href = waLink(negocio.telefono, msg);
    return msg;
  };

  form.addEventListener('input', armar);
  form.addEventListener('submit', (e) => e.preventDefault());
  armar();

  $('[data-copiar]', form)?.addEventListener('click', async (e) => {
    const b = e.currentTarget as HTMLButtonElement;
    try { await navigator.clipboard.writeText(armar()); b.textContent = 'Mensaje copiado'; }
    catch { b.textContent = 'No se pudo copiar'; }
    setTimeout(() => { b.textContent = 'Copiar mensaje'; }, 2200);
  });

  // «Consultar» en cada servicio: lo marca en el formulario
  $$<HTMLAnchorElement>('[data-elegir]').forEach((a) => a.addEventListener('click', () => {
    const c = $$<HTMLInputElement>('input[name="servicio"]', form).find((i) => i.value === a.dataset.elegir);
    if (c) { c.checked = true; armar(); }
  }));
}

function galeria(): void {
  const caja = $<HTMLDialogElement>('[data-caja]');
  if (!caja) return;
  const grandes = $$<HTMLImageElement>('[data-grande]', caja);
  $$<HTMLButtonElement>('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
    grandes.forEach((g) => { g.hidden = g.dataset.grande !== b.dataset.zoom; });
    caja.showModal();
  }));
  $('[data-cerrar]', caja)?.addEventListener('click', () => caja.close());
  caja.addEventListener('click', (e) => { if (e.target === caja) caja.close(); });
}

import { createRoot, type Root } from 'react-dom/client';
import CountUp from './components/react-bits/CountUp/CountUp';
import SquishSwitch from './components/react-bits/SquishSwitch/SquishSwitch';
import SpringCheck from './components/react-bits/SpringCheck/SpringCheck';

const roots = new WeakMap<Element, Root>();
const rootOf = (el: Element) => {
  let r = roots.get(el);
  if (!r) { r = createRoot(el); roots.set(el, r); }
  return r;
};
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

(window as any).RB = {
  count(el: HTMLElement, to: number) {
    if (reduced()) { el.textContent = String(to); return; }
    rootOf(el).render(<CountUp to={to} duration={1.2} separator=" " />);
  },
  squish(el: HTMLElement, p: { checked: boolean; label: string; onChange: (v: boolean) => void }) {
    rootOf(el).render(
      <SquishSwitch checked={p.checked} label={p.label} onChange={p.onChange}
        width={54} height={30} radius={15} trackColor="var(--line)" trackOnColor="var(--acc)" thumbColor="var(--card)" thumbOnColor="#fff" />
    );
  },
  check(el: HTMLElement, p: { checked: boolean; label: string; onChange: (v: boolean) => void }) {
    rootOf(el).render(
      <SpringCheck checked={p.checked} label={p.label} onChange={p.onChange}
        color="var(--ink)" fillColor="var(--ink)" checkColor="var(--bg)" boxSize={20} fontSize={14} strike="left" doneOpacity={0.6} />
    );
  }
};

import { t } from '../../i18n/lang';

interface Stack {
  title: string;
  about: string;
  /** From the hardware upwards; the last entries are drawn side by side as the isolated units. */
  base: string[];
  /** Each unit's first line is its own kernel. */
  units: { label: string; lines: string[]; kernel?: boolean }[];
  /** Index in `base` of the kernel all units share. */
  sharedKernel?: number;
  unitName: string;
}

// Functions, so the texts follow the language of the page.
const vm = (): Stack => ({
  title: t('Virtual machines'),
  about: t('Each guest boots a kernel of its own, so each can be a different operating system. The isolation is enforced by the hypervisor with hardware support.'),
  base: [t('Hardware'), t('Host system with hypervisor')],
  unitName: t('Virtual machine'),
  units: [
    { label: 'VM 1', lines: [t('Guest kernel'), t('Libraries'), t('Application')], kernel: true },
    { label: 'VM 2', lines: [t('Guest kernel'), t('Libraries'), t('Application')], kernel: true },
  ],
});

const containers = (): Stack => ({
  title: t('Containers'),
  about: t('One kernel serves every container. An image holds libraries and the application, never a kernel, so a container starts in milliseconds and is megabytes in size.'),
  base: [t('Hardware'), t('Host system: one shared kernel'), t('Container runtime')],
  sharedKernel: 1,
  unitName: t('Container'),
  units: [
    { label: t('Container {n}', { n: 1 }), lines: [t('Libraries'), t('Application')] },
    { label: t('Container {n}', { n: 2 }), lines: [t('Libraries'), t('Application')] },
    { label: t('Container {n}', { n: 3 }), lines: [t('Libraries'), t('Application')] },
  ],
});

function StackView({ stack }: { stack: Stack }) {
  return (
    <section className="stack" aria-label={stack.title}>
      <h3>{stack.title}</h3>
      <div className="stack-units">
        {stack.units.map((u) => (
          <div key={u.label} className="stack-unit">
            <span className="stack-unit-name">{u.label}</span>
            {u.lines.map((l, i) => (
              <span key={l} className={`stack-layer${u.kernel && i === 0 ? ' is-kernel' : ''}`}>
                {l}
              </span>
            ))}
          </div>
        ))}
      </div>
      {stack.base
        .map((b, i) => ({ b, kernel: i === stack.sharedKernel }))
        .reverse()
        .map(({ b, kernel }) => (
        <div key={b} className={`stack-layer is-base${kernel ? ' is-kernel' : ''}`}>
          {b}
        </div>
      ))}
      <p className="muted small">{stack.about}</p>
    </section>
  );
}

/** Virtual machines and containers as two stacks side by side: one kernel per guest, or one shared kernel. */
export default function ContainerStacks() {
  return (
    <div className="stacks">
      <StackView stack={vm()} />
      <StackView stack={containers()} />
    </div>
  );
}

import type { ReactNode } from 'react';
import './Projects.css';
import plixAppLogo from '../assets/apple-touch-icon.png';
import bipouAppLogo from '../assets/bipou-icon.png';
import aevaAppLogo from '../assets/aeva-icon.png';

type Tech = {
  name: string;
  icon: 'react' | 'typescript' | 'supabase' | 'tailwind' | 'javascript' | 'web' | 'ocr' | 'godot' | 'krita';
};

function PlixPreview() {
  const bars = [
    { month: 'Jan', h: 22 },
    { month: 'Fev', h: 38 },
    { month: 'Mar', h: 52 },
    { month: 'Abr', h: 44 },
    { month: 'Mai', h: 68 },
    { month: 'Jun', h: 88, active: true },
    { month: 'Jul', h: 0 },
    { month: 'Ago', h: 0 },
  ];

  return (
    <div className="plix-preview" aria-hidden="true">
      <div className="plix-preview__top-bar" />
      <div className="plix-preview__header">
        <div className="plix-preview__logo-row">
          <span className="plix-preview__wordmark">PLIX</span>
          <div className="plix-preview__user-info">
            <span className="plix-preview__username">Paulo de Biagi</span>
            <span className="plix-preview__rank">OURO</span>
          </div>
        </div>
        <div className="plix-preview__months">
          {['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago'].map((m, i) => (
            <span key={m} className={i === 5 ? 'active' : ''}>{m}</span>
          ))}
        </div>
      </div>

      <div className="plix-preview__body">
        <p className="plix-preview__kicker">VOCÊ GANHOU ESTE MÊS</p>
        <p className="plix-preview__amount">R$ 4.517<span>,67</span></p>
        <div className="plix-preview__stats-row">
          <div className="plix-preview__stat">
            <span>FATURAMENTO</span>
            <strong>R$ 42.300</strong>
          </div>
          <div className="plix-preview__stat">
            <span>LANÇAMENTOS</span>
            <strong>21</strong>
          </div>
        </div>
        <div className="plix-preview__chart">
          {bars.map(({ month, h, active }) => (
            <div key={month} className="plix-preview__bar-col">
              <div
                className={`plix-preview__bar${active ? ' plix-preview__bar--active' : ''}`}
                style={{ height: h > 0 ? `${h}%` : '3px' }}
              />
              <span className={active ? 'active' : ''}>{month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="plix-preview__nav">
        {['Lançar', 'Pré-Venda', 'Histórico', 'Resumo', 'Metas'].map((tab) => (
          <span key={tab} className={tab === 'Resumo' ? 'active' : ''}>{tab}</span>
        ))}
      </div>
    </div>
  );
}

function BipouPreview() {
  return (
    <figure className="bipou-preview" aria-label="Esboço da tela de leitura do Bipou com dados fictícios">
      <div className="bipou-preview__header" aria-hidden="true">
        <span>BIPOU · SAÍDA</span>
        <span>ORÇAMENTO EXEMPLO</span>
      </div>
      <div className="bipou-preview__camera" aria-hidden="true">
        <div className="bipou-preview__guide">
          <div className="bipou-preview__label">
            <strong>iPhone · Preto · 128 GB</strong>
            <span>Serial: EXEMPLO0001</span>
            <span className="bipou-preview__barcode" />
          </div>
        </div>
        <span className="bipou-preview__hint">Etiqueta dentro da área</span>
      </div>
      <div className="bipou-preview__footer" aria-hidden="true">
        <span>Leitura de etiquetas</span>
        <span>1 aparelho neste orçamento</span>
      </div>
    </figure>
  );
}

function AevaPreview() {
  return (
    <figure className="aeva-preview" aria-label="Identidade visual do jogo AEVA">
      <div className="aeva-preview__mark">
        <img src={aevaAppLogo} alt="" width="136" height="132" />
      </div>
      <div className="aeva-preview__identity">
        <strong>AEVA</strong>
        <span className="aeva-preview__subtitle">Entre Eras</span>
        <span>Ação · Sobrevivência · Fantasia</span>
      </div>
    </figure>
  );
}

const aevaStack: Tech[] = [
  { name: 'Godot', icon: 'godot' },
  { name: 'Krita', icon: 'krita' },
];

const bipouStack: Tech[] = [
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'HTML/CSS', icon: 'web' },
  { name: 'Tesseract.js', icon: 'ocr' },
  { name: 'Supabase', icon: 'supabase' },
];

const plixStack: Tech[] = [
  { name: 'React', icon: 'react' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Tailwind', icon: 'tailwind' },
];

function TechIcon({ icon }: { icon: Tech['icon'] }) {
  if (icon === 'godot') {
    return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M12 14h24l4 8-3 14H11L8 22l4-8ZM15 14V9l5 4m13 1V9l-5 4M15 25h3m12 0h3M20 32h8" /></svg>;
  }

  if (icon === 'krita') {
    return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="m18 27 17-17 5 5-17 17M18 27c-6-1-10 2-10 8v5h5c6 0 9-4 10-8z" /></svg>;
  }

  if (icon === 'javascript') {
    return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect x="7" y="7" width="34" height="34" rx="5" /><path d="M21 18v12c0 5-7 5-8 1m23-12c-2-3-8-2-8 2 0 5 8 3 8 8 0 4-6 5-9 2" /></svg>;
  }

  if (icon === 'web') {
    return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="m18 15-9 9 9 9m12 0 9-9-9-9m-2-3-8 24" /></svg>;
  }

  if (icon === 'ocr') {
    return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M18 8H8v10m22-10h10v10m0 12v10H30m-12 0H8V30m5-6h22m-17-7h12m-12 14h12" /></svg>;
  }

  if (icon === 'react') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <circle cx="24" cy="24" r="3.4" />
        <ellipse cx="24" cy="24" rx="18" ry="7" />
        <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(120 24 24)" />
      </svg>
    );
  }

  if (icon === 'typescript') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <rect x="7" y="7" width="34" height="34" rx="5" />
        <path d="M16 18h14M23 18v16M31 25c1.1-1 2.5-1.4 4.1-1.1 1.4.2 2.6.8 3.4 1.7M31 33c1.2 1 2.7 1.4 4.4 1.2 1.9-.3 3.1-1.3 3.1-2.8 0-3.8-6.8-2.1-6.8-5.4" />
      </svg>
    );
  }

  if (icon === 'supabase') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <path d="M27 7 11 28h15v13l15-21H26V7Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M14 21c1.2-4.8 4.8-7.2 9.6-6 2.4.6 4.8 1.8 6 3.6-2.4.6-4.8.6-7.2-1.2-1.2-.6-2.4-1.2-3.6.6-1.2.6-1.8 1.8-1.8 3.6 4.8-1.2 9.6-.6 13.2 2.4-1.2 4.8-4.8 7.2-9.6 6-2.4-.6-4.8-1.8-6-3.6 2.4-.6 4.8-.6 7.2 1.2 1.2.6 2.4 1.2 3.6-.6 1.2-.6 1.8-1.8 1.8-3.6-4.8 1.2-9.6.6-13.2-2.4Z" />
      <path d="M25 29c1.2-4.8 4.8-7.2 9.6-6 2.4.6 4.8 1.8 6 3.6-2.4.6-4.8.6-7.2-1.2-1.2-.6-2.4-1.2-3.6.6-1.2.6-1.8 1.8-1.8 3.6 4.8-1.2 9.6-.6 13.2 2.4-1.2 4.8-4.8 7.2-9.6 6-2.4-.6-4.8-1.8-6-3.6 2.4-.6 4.8-.6 7.2 1.2 1.2.6 2.4 1.2 3.6-.6 1.2-.6 1.8-1.8 1.8-3.6-4.8 1.2-9.6.6-13.2-2.4Z" />
    </svg>
  );
}

function TechStack({ items }: { items: Tech[] }) {
  return (
    <ul className="project-card__stack" aria-label="Stack utilizada" tabIndex={0}>
      {items.map((tech) => (
        <li key={tech.name} className={`project-card__tech project-card__tech--${tech.icon}`}>
          <TechIcon icon={tech.icon} />
          <span>{tech.name}</span>
        </li>
      ))}
    </ul>
  );
}

type ProjectCardProps = {
  id: string;
  title: string;
  status: string;
  description: string;
  metadata: string;
  icon: string;
  preview: ReactNode;
  stack: Tech[];
  ai: string;
  ide: string;
  href?: string;
};

function ProjectCard({ id, title, status, description, metadata, icon, preview, stack, ai, ide, href }: ProjectCardProps) {
  const iconImage = <img src={icon} alt="" width="192" height="192" className="project-card__logo" />;
  return (
    <article id={id} className="project-card project-card--aligned" data-reveal="zoom" aria-labelledby={`${id}-title`}>
      <div className="project-card__preview">{preview}</div>
      <div className="project-card__header">
        {href ? (
          <a className="project-card__logo-frame" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${title}`}>
            {iconImage}
          </a>
        ) : (
          <span className="project-card__logo-frame">{iconImage}</span>
        )}
        <div className="project-card__header-info">
          <span className="project-card__badge">{status}</span>
          <h3 id={`${id}-title`} className="project-card__name">{title}</h3>
        </div>
      </div>
      <p className="project-card__desc">{description}</p>
      <p className="project-card__meta">{metadata}</p>
      <div className="project-card__tooling">
        <TechStack items={stack} />
        <aside className="project-card__credits" aria-label="Créditos de desenvolvimento">
          <span className="project-card__credits-label">Desenvolvimento assistido por IA</span>
          <div className="project-card__credits-values">
            <span><b>IA:</b> {ai}</span>
            <span><b>IDE:</b> {ide}</span>
          </div>
        </aside>
      </div>
      <div className="project-card__footer">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="project-card__link">
            Ver o Plix →
          </a>
        ) : (
          <span className="project-card__footer-note">Prévia ilustrativa</span>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projetos" className="section-inner projects-section" data-reveal="fade">
      <div className="projects__header">
        <p className="projects__kicker">produto, tentativa, execução</p>
        <h2 className="section-title">Projetos</h2>
      </div>

      <div className="projects__grid">
        <ProjectCard
          id="plix"
          title="Plix App"
          status="Em teste com usuários"
          description="Ferramenta de gestão de vendas e cálculo de comissão para vendedores de loja. Feita por quem viveu o problema."
          metadata="Produto · Mobile · 2025"
          icon={plixAppLogo}
          preview={<PlixPreview />}
          stack={plixStack}
          ai="Claude Sonnet 5.5"
          ide="Antigravity IDE"
          href="https://plixv2.vercel.app"
        />
        <ProjectCard
          id="bipou"
          title="Bipou | Conferência de números de série pelo iPhone"
          status="Status: protótipo em testes."
          description="Criei um app web que usa a câmera do iPhone para fotografar etiquetas de caixas e registrar modelo, cor, capacidade e número de série. A ideia é reduzir erros de digitação na conferência dos produtos antes da emissão da nota fiscal. O app também organiza os itens por orçamento e gera uma declaração de conferência em A4."
          metadata="Web app · Mobile"
          icon={bipouAppLogo}
          preview={<BipouPreview />}
          stack={bipouStack}
          ai="Astra 6.2"
          ide="VS Code"
        />
        <ProjectCard
          id="aeva"
          title="AEVA: Entre Eras"
          status="Em desenvolvimento"
          description="Projeto pessoal de um jogo 2D PvE com arte inspirada em anime, exploração de dimensões fantásticas, combate, personalização de personagens, progressão e puzzles. Estou desenvolvendo a experiência inicial e o tutorial com foco em dispositivos móveis, com planos de expansão para PC."
          metadata="Game · 2D · Mobile"
          icon={aevaAppLogo}
          preview={<AevaPreview />}
          stack={aevaStack}
          ai="Claude Opus 5.6"
          ide="VS Code"
        />
      </div>
    </section>
  );
}

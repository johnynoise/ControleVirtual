import { useEffect, useState, type ReactNode } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  ArrowsLeftRight,
  ChartLineUp,
  ClockCounterClockwise,
  Gear,
  List,
  MagnifyingGlass,
  Moon,
  Package,
  Receipt,
  ShoppingCart,
  SquaresFour,
  Storefront,
  Sun,
  Tag,
  Truck,
  Users,
  Wallet,
  Warning,
  X,
} from "@phosphor-icons/react";
import { api } from "../services/api";
import BuscaGlobal from "./BuscaGlobal";
import { useConfiguracao } from "./ConfiguracaoContext";
import { iniciais } from "../lib/ui";

const icones: Record<string, ReactNode> = {
  dashboard: <SquaresFour size={18} weight="duotone" aria-hidden="true" />,
  vendas: <ShoppingCart size={18} weight="bold" aria-hidden="true" />,
  produtos: <Package size={18} weight="duotone" aria-hidden="true" />,
  movimentacoes: <ArrowsLeftRight size={18} weight="duotone" aria-hidden="true" />,
  fornecedores: <Storefront size={18} weight="duotone" aria-hidden="true" />,
  clientes: <Users size={18} weight="duotone" aria-hidden="true" />,
  categorias: <Tag size={18} weight="duotone" aria-hidden="true" />,
  relatorios: <ChartLineUp size={18} weight="duotone" aria-hidden="true" />,
  historico: <ClockCounterClockwise size={18} weight="duotone" aria-hidden="true" />,
  fiado: <Wallet size={18} weight="duotone" aria-hidden="true" />,
  delivery: <Truck size={18} weight="duotone" aria-hidden="true" />,
  defeitos: <Warning size={18} weight="duotone" aria-hidden="true" />,
  despesas: <Receipt size={18} weight="duotone" aria-hidden="true" />,
};

interface LinkItem {
  to: string;
  rotulo: string;
  icone: keyof typeof icones;
  end?: boolean;
}

const GRUPOS: { titulo: string; itens: LinkItem[] }[] = [
  {
    titulo: "Vendas",
    itens: [
      { to: "/vendas/historico", rotulo: "Histórico", icone: "historico" },
      { to: "/delivery", rotulo: "Delivery", icone: "delivery" },
      { to: "/contas-a-receber", rotulo: "A prazo", icone: "fiado" },
      { to: "/defeitos", rotulo: "Defeitos", icone: "defeitos" },
    ],
  },
  {
    titulo: "Catálogo",
    itens: [
      { to: "/produtos", rotulo: "Produtos", icone: "produtos" },
      { to: "/movimentacoes", rotulo: "Estoque", icone: "movimentacoes" },
      { to: "/categorias", rotulo: "Categorias", icone: "categorias" },
    ],
  },
  {
    titulo: "Contatos",
    itens: [
      { to: "/clientes", rotulo: "Clientes", icone: "clientes" },
      { to: "/fornecedores", rotulo: "Fornecedores", icone: "fornecedores" },
    ],
  },
  {
    titulo: "Financeiro",
    itens: [{ to: "/despesas", rotulo: "Despesas", icone: "despesas" }],
  },
  {
    titulo: "Análise",
    itens: [{ to: "/relatorios", rotulo: "Relatórios", icone: "relatorios" }],
  },
];

type Tema = "claro" | "escuro";

export default function Layout() {
  const { config } = useConfiguracao();
  const location = useLocation();
  const [online, setOnline] = useState<boolean | null>(null);
  const [buscaAberta, setBuscaAberta] = useState(false);
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);

  const nomeLoja = config?.nome_loja || "ControleVirtual";
  const [tema, setTema] = useState<Tema>(
    () => (document.documentElement.dataset.tema as Tema) || "claro"
  );

  // Fecha o drawer mobile ao navegar para outra rota.
  useEffect(() => {
    setMenuMobileAberto(false);
  }, [location.pathname]);

  // Aplica o tema no <html> e persiste a escolha.
  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", tema === "escuro" ? "#090d16" : "#f6f8fb");
    }
    try {
      localStorage.setItem("tema", tema);
    } catch {
      /* localStorage indisponível: mantém só na sessão. */
    }
  }, [tema]);

  useEffect(() => {
    api
      .get("/health")
      .then((res) => setOnline((res.data.status ?? "ok") === "ok"))
      .catch(() => setOnline(false));
  }, []);

  // Atalho global: Ctrl+K (ou ⌘K no Mac) abre/fecha a busca; Esc fecha o drawer mobile.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        setBuscaAberta((v) => !v);
      } else if (e.key === "Escape" && menuMobileAberto) {
        setMenuMobileAberto(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuMobileAberto]);

  const statusClasse = online === null ? "" : online ? "ok" : "off";
  const statusTexto =
    online === null ? "Conectando…" : online ? "Sistema online" : "Sem conexão";

  return (
    <div className="app-shell">
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      {/* Cabeçalho mobile */}
      <header className="mobile-header no-print">
        <div className="mobile-header-left">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuMobileAberto((v) => !v)}
            aria-label={menuMobileAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuMobileAberto}
          >
            {menuMobileAberto ? (
              <X size={20} weight="bold" aria-hidden="true" />
            ) : (
              <List size={20} weight="bold" aria-hidden="true" />
            )}
          </button>
          <span className="mobile-brand-nome">{nomeLoja}</span>
        </div>
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setBuscaAberta(true)}
          aria-label="Buscar (Ctrl+K)"
        >
          <MagnifyingGlass size={18} weight="bold" aria-hidden="true" />
        </button>
      </header>

      <div
        className={`sidebar-overlay no-print${menuMobileAberto ? " aberta" : ""}`}
        onClick={() => setMenuMobileAberto(false)}
        aria-hidden="true"
      />

      <aside className={`sidebar no-print${menuMobileAberto ? " aberta" : ""}`}>
        <div className="sidebar-brand">
          {config?.logo ? (
            <img src={config.logo} alt={nomeLoja} className="brand-logo" />
          ) : (
            <span className="brand-mark">{iniciais(nomeLoja)}</span>
          )}
          <span className="brand-text">{nomeLoja}</span>
        </div>

        <button
          type="button"
          className="sidebar-busca"
          onClick={() => setBuscaAberta(true)}
          title="Buscar (Ctrl+K)"
        >
          <MagnifyingGlass size={16} weight="bold" aria-hidden="true" />
          <span className="sidebar-busca-texto">Buscar…</span>
          <kbd className="sidebar-busca-kbd">Ctrl K</kbd>
        </button>

        <nav className="sidebar-nav" aria-label="Navegação principal">
          <NavLink to="/dashboard" title="Início">
            {icones.dashboard}
            <span>Início</span>
          </NavLink>

          <NavLink to="/vendas" title="Vender (PDV)" end className="nav-vender">
            {icones.vendas}
            <span>Vender (PDV)</span>
          </NavLink>

          {GRUPOS.map((g) => (
            <div className="nav-grupo" key={g.titulo}>
              <span className="nav-grupo-titulo">{g.titulo}</span>
              {g.itens.map((l) => (
                <NavLink key={l.to} to={l.to} title={l.rotulo} end={l.end}>
                  {icones[l.icone]}
                  <span>{l.rotulo}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <NavLink to="/configuracoes" className="sidebar-config" title="Configurações">
            <Gear size={18} weight="duotone" aria-hidden="true" />
            <span>Configurações</span>
          </NavLink>

          <button
            type="button"
            className="tema-toggle"
            onClick={() => setTema((t) => (t === "escuro" ? "claro" : "escuro"))}
            title={tema === "escuro" ? "Mudar para modo claro" : "Mudar para modo escuro"}
          >
            {tema === "escuro" ? (
              <Sun size={18} weight="duotone" aria-hidden="true" />
            ) : (
              <Moon size={18} weight="duotone" aria-hidden="true" />
            )}
            <span>{tema === "escuro" ? "Modo claro" : "Modo escuro"}</span>
          </button>

          <div className="status" role="status" aria-live="polite">
            <span className={`status-dot ${statusClasse}`} aria-hidden="true" />
            <span>{statusTexto}</span>
          </div>
        </div>
      </aside>

      <div className="main">
        <main id="conteudo-principal" className="content" tabIndex={-1}>
          <Outlet />
        </main>
      </div>

      <BuscaGlobal aberto={buscaAberta} onFechar={() => setBuscaAberta(false)} />
    </div>
  );
}

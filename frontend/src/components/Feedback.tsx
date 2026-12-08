import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle, Info, X, XCircle } from "@phosphor-icons/react";

// ------------------------------------------------------------------
// Sistema de feedback global: notificações (toasts) e confirmação.
// Um único provider expõe dois hooks: useToast() e useConfirm().
// ------------------------------------------------------------------

type TipoToast = "sucesso" | "erro" | "info";

interface ToastItem {
  id: number;
  tipo: TipoToast;
  texto: string;
}

interface ToastAPI {
  sucesso: (texto: string) => void;
  erro: (texto: string) => void;
  info: (texto: string) => void;
}

interface ConfirmOpts {
  titulo: string;
  mensagem?: string;
  confirmar?: string;
  cancelar?: string;
  perigo?: boolean;
}

type ConfirmFn = (opts: ConfirmOpts) => Promise<boolean>;

const ToastCtx = createContext<ToastAPI | null>(null);
const ConfirmCtx = createContext<ConfirmFn | null>(null);

export function useToast(): ToastAPI {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast precisa estar dentro de <FeedbackProvider>");
  return ctx;
}

export function useConfirm(): ConfirmFn {
  const ctx = useContext(ConfirmCtx);
  if (!ctx) throw new Error("useConfirm precisa estar dentro de <FeedbackProvider>");
  return ctx;
}

const ICONES: Record<TipoToast, ReactNode> = {
  sucesso: <CheckCircle size={20} weight="fill" aria-hidden="true" />,
  erro: <XCircle size={20} weight="fill" aria-hidden="true" />,
  info: <Info size={20} weight="fill" aria-hidden="true" />,
};

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const remover = useCallback((id: number) => {
    setToasts((atual) => atual.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (tipo: TipoToast, texto: string) => {
      const id = ++idRef.current;
      setToasts((atual) => [...atual, { id, tipo, texto }]);
      window.setTimeout(() => remover(id), 3800);
    },
    [remover]
  );

  const toastApi = useMemo<ToastAPI>(
    () => ({
      sucesso: (t) => push("sucesso", t),
      erro: (t) => push("erro", t),
      info: (t) => push("info", t),
    }),
    [push]
  );

  const [confirmState, setConfirmState] = useState<{
    opts: ConfirmOpts;
    resolve: (v: boolean) => void;
  } | null>(null);

  const confirmar = useCallback<ConfirmFn>(
    (opts) => new Promise<boolean>((resolve) => setConfirmState({ opts, resolve })),
    []
  );

  function responder(valor: boolean) {
    confirmState?.resolve(valor);
    setConfirmState(null);
  }

  return (
    <ToastCtx.Provider value={toastApi}>
      <ConfirmCtx.Provider value={confirmar}>
        {children}

        <div className="toast-container" aria-live="polite" aria-atomic="false">
          {toasts.map((t) => (
            <div key={t.id} className={`toast toast-${t.tipo}`} role="status">
              <span className="toast-icone">{ICONES[t.tipo]}</span>
              <span className="toast-texto">{t.texto}</span>
              <button
                type="button"
                className="toast-fechar"
                onClick={() => remover(t.id)}
                aria-label="Fechar notificação"
              >
                <X size={14} weight="bold" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        {confirmState && (
          <div className="recibo-overlay" onClick={() => responder(false)}>
            <div
              className="modal-box modal-confirm"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              <h2>{confirmState.opts.titulo}</h2>
              {confirmState.opts.mensagem && (
                <p className="muted" style={{ marginTop: "0.35rem" }}>
                  {confirmState.opts.mensagem}
                </p>
              )}
              <div className="form-acoes">
                <button
                  type="button"
                  className={`btn ${confirmState.opts.perigo ? "perigo" : "primario"}`}
                  onClick={() => responder(true)}
                  autoFocus
                >
                  {confirmState.opts.confirmar ?? "Confirmar"}
                </button>
                <button
                  type="button"
                  className="btn secundario"
                  onClick={() => responder(false)}
                >
                  {confirmState.opts.cancelar ?? "Cancelar"}
                </button>
              </div>
            </div>
          </div>
        )}
      </ConfirmCtx.Provider>
    </ToastCtx.Provider>
  );
}

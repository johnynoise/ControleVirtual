import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Package } from "@phosphor-icons/react";

interface Acao {
  rotulo: string;
  onClick?: () => void;
  to?: string;
}

/**
 * Estado vazio reutilizável: ícone + título + descrição + ação opcional.
 * `tom="sucesso"` para situações positivas (ex.: nada pendente).
 */
export default function EstadoVazio({
  titulo,
  descricao,
  acao,
  icone,
  tom = "neutro",
}: {
  titulo: string;
  descricao?: string;
  acao?: Acao;
  icone?: ReactNode;
  tom?: "neutro" | "sucesso";
}) {
  const iconeFinal =
    icone ??
    (tom === "sucesso" ? (
      <CheckCircle size={26} weight="duotone" aria-hidden="true" />
    ) : (
      <Package size={26} weight="duotone" aria-hidden="true" />
    ));

  return (
    <div className="estado-vazio">
      <span className={`ev-icone ${tom}`}>{iconeFinal}</span>
      <p className="ev-titulo">{titulo}</p>
      {descricao && <p className="ev-descricao">{descricao}</p>}
      {acao &&
        (acao.to ? (
          <Link to={acao.to} className="btn primario">
            {acao.rotulo}
          </Link>
        ) : (
          <button type="button" className="btn primario" onClick={acao.onClick}>
            {acao.rotulo}
          </button>
        ))}
    </div>
  );
}

import { ArrowClockwise, WarningCircle } from "@phosphor-icons/react";

/**
 * Estado de erro padronizado: ícone + mensagem + ação de "Tentar de novo".
 * Usado quando uma tela não consegue carregar seus dados.
 */
export default function EstadoErro({
  mensagem,
  onTentarNovamente,
}: {
  mensagem?: string | null;
  onTentarNovamente?: () => void;
}) {
  return (
    <div className="estado-erro">
      <span className="ee-icone">
        <WarningCircle size={26} weight="duotone" aria-hidden="true" />
      </span>
      <p className="ee-titulo">Não foi possível carregar</p>
      <p className="ee-msg">
        {mensagem ?? "Verifique sua conexão e tente novamente."}
      </p>
      {onTentarNovamente && (
        <button type="button" className="btn secundario" onClick={onTentarNovamente}>
          <ArrowClockwise size={16} weight="bold" aria-hidden="true" />
          Tentar de novo
        </button>
      )}
    </div>
  );
}

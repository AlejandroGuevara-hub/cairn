import symbolUrl from '@brand/simbolo.svg';

interface TopBarProps {
  context: string;
  onBack?: () => void;
  backLabel?: string;
  backDisabled?: boolean;
}

export function TopBar({
  context,
  onBack,
  backLabel = 'Biblioteca',
  backDisabled = false,
}: TopBarProps) {
  return (
    <header className="topbar">
      <div className="brand">
        <img className="brand-symbol" src={symbolUrl} alt="" aria-hidden="true" />
        <span className="brand-name">Cairn</span>
      </div>

      {onBack ? (
        <button
          type="button"
          className="topbar-back"
          onClick={onBack}
          disabled={backDisabled}
          aria-label={`Volver a ${backLabel}`}
        >
          ← {backLabel}
        </button>
      ) : null}

      <span className="topbar-context" aria-current="page">
        {context}
      </span>
      <span className="topbar-spacer" />
      <span className="topbar-local">Local</span>
    </header>
  );
}

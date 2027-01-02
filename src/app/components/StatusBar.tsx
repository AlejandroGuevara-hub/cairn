interface StatusBarProps {
  status: string;
  error?: boolean;
  items: string[];
}

export function StatusBar({ status, error = false, items }: StatusBarProps) {
  return (
    <footer className="statusbar">
      <span
        className={error ? 'statusbar-status is-error' : 'statusbar-status'}
        role={error ? 'alert' : undefined}
      >
        {status}
      </span>
      {items.map((item) => (
        <span key={item} className="statusbar-item">
          {item}
        </span>
      ))}
    </footer>
  );
}

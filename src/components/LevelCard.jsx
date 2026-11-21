function LevelCard({ level, title, description, selected, onSelect, footer }) {
  return (
    <div
      className={`level-card ${selected ? 'selected' : ''}`}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect();
        }
      }}
    >
      <span className="level-badge">{level}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      {footer}
    </div>
  );
}

export default LevelCard;

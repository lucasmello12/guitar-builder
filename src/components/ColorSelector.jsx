function ColorSelector({ title, options, selected, onSelect }) {
  return (
    <div className="selector">
      <h3>{title}</h3>

      <div className="color-options">
        {options.map((option) => (
          <button
            key={option.value}
            className={`color-circle ${
              selected === option.value ? 'active' : ''
            }`}
            style={{ backgroundColor: option.color }}
            onClick={() => onSelect(option.value)}
            aria-label={option.value}
          />
        ))}
      </div>
    </div>
  )
}

export default ColorSelector
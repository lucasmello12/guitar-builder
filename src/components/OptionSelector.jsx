function OptionSelector({ title, options, selected, onSelect }) {
  return (
    <div className="selector">
      <h3>{title}</h3>

      <div className="button-options">
        {options.map((option) => (
          <button
            key={option.value}
            className={`option-button ${
              selected === option.value ? 'active' : ''
            }`}
            onClick={() => onSelect(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default OptionSelector
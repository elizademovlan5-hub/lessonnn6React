function Options({ options, selectAnswer, selected }) {
  return (
    <div>

      {options.map((item, index) => (
        <button
          key={index}
          className={selected === index ? "active" : ""}
          onClick={() => selectAnswer(index)}
        >
          {item.text}
        </button>
      ))}

    </div>
  );
}

export default Options;
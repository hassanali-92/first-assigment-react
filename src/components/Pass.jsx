function Pass({ name = "Unknown", color = "green", marks, grade }) {
  return (
    <div>
      <h1 style={{ color: color }}>Pass!</h1>
      <p>
        Mr/Mrs {name}, your marks are {marks}. {grade}
      </p>
    </div>
  );
}

export default Pass;

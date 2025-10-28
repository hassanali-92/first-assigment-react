import Huss from "./components/Task2";
import Task from "./components/Tasks";
import Task3 from "./components/Task3";
import Result from "./components/Result";
import Task4 from "./components/Task4";

function App() {
  let students = [
    { name: "Ahmed", marks: 95, color: "green", grade: "Your grade is A+" },
    { name: "Ali", marks: 40, color: "red", grade: "Your grade is F" },
    { name: "Zubair", marks: 50, color: "green", grade: "Your grade is C" },
    { name: "Mujtaba", marks: 30, color: "red", grade: "Your grade is F" },
    { name: "Mujtaba", marks: 69, color: "green", grade: "Your grade is B" },
    { name: "Mujtaba", marks: 20, color: "red", grade: "Your grade is F" },
    { name: "Mujtaba", marks: 70, color: "green", grade: "Your grade is A" },
  ];

  return (
    <div>
      <h1>Task Starts:</h1>

      {students.map((student, index) => (
        <Result
          key={index}
          marks={student.marks}
          color={student.color}
          name={student.name}
          grade={student.grade}
        />
      ))}

      <Task />
      <Huss />
      <Task3 />
      <Task4 />
    </div>
  );
}

export default App;

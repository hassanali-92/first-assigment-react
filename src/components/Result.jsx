import Fail from "./Fail";
import Pass from "./Pass";

function Result(props) {
  if (props.marks > 40) {
    return (
      <Pass
        marks={props.marks}
        color={props.color}
        name={props.name}
        grade={props.grade}
      />
    );
  } else {
    return (
      <Fail
        marks={props.marks}
        color={props.color}
        name={props.name}
        grade={props.grade}
      />
    );
  }
}

export default Result;

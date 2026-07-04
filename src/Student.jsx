import styles from "./Students.module.css";

function Student(props) {
  return (
    <div className={styles.student}>
      <h1>Student Name: {props.name}</h1>
      <p>Age: {props.age}</p>
      <p>isStudent: {props.isStudent ? "yes" : "no"}</p>
    </div>
  );
}

export default Student;
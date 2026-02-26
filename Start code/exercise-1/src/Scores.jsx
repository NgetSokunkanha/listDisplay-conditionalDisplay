function Scores(props) {
  const scores = props.courseResults.map(s => s.score);
  const avg = scores.reduce((a, b) => a + b) / scores.length;
  const min = Math.min(...scores);
  const max = Math.max(...scores);

  return (
    <div className="scores">
      <h1>{props.courseName}</h1>

      <table>
        <thead>
          <tr>
            <th>First name</th>
            <th>Last name</th>
            <th>Score</th>
          </tr>
        </thead>
        
        <tbody>
          {props.courseResults.map((student, index) => (
            <tr key={index}>
              <td>{student.firstName}</td>
              <td>{student.lastName}</td>
              <td className={student.score < 50 ? "warning" : ""}>
                {student.score}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="statistic">
        <p>Average: {avg.toFixed(0)}</p>
        <p>Min: {min}</p>
        <p>Max: {max}</p>
      </div>
    </div>

  );
}

export default Scores;
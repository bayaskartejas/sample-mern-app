import axios from "axios"
import { useState } from "react";
import { useEffect } from "react"
function App() {
  const [students, setStudents] = useState([])
  const getStudents = async () => {
    let x = await axios.get("http://localhost:5000/students");
    setStudents(x.data);
  }
  useEffect(()=> {
      getStudents();
  },[])
  return (
    <>
      <table>
        <tr>
          <th>uid</th>
          <th>name</th>
          <th>city</th>
          <th>email</th>
          <th>mobile</th>
        </tr>
        {students.map(e => <tr>
          <td>{e.uid}</td>
          <td>{e.name}</td>
          <td>{e.city}</td>
          <td>{e.email}</td>
          <td>{e.mobile}</td>
        </tr>)}
      </table>
    </>
  )
}

export default App

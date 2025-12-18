import './App.css'
import { useEffect, useState } from 'react'
import { EmployeeData } from './EmployeeData'

function App() {
  const [data, setData] = useState([])
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [age, setAge] = useState(0)
  const [id, setId] = useState(0)
  const [isUpdate, setIsUpdate] = useState(false)

  useEffect(() => {
  setData(EmployeeData)
  },[])

  const handleEdit = (id) => {
    setIsUpdate(true)
    const filteredData = data.filter((employee) => employee.id === id)
    if (filteredData.length > 0) {
    setFirstName(filteredData[0].firstName)
    setLastName(filteredData[0].lastName)
    setAge(filteredData[0].age)
    setId(filteredData[0].id)
    }
  }

  const handleDelete = (id) => {
    if (id > 0) {
    if (window.confirm("Are you sure to delete this record?")) {
    const filteredData = data.filter((employee) => employee.id !== id)
    setData(filteredData)
    }
    }
  }

  // fixed with validation
  const handlesave = () => {
    let error = ""

    if (firstName === "")
      error += "First name is required\n"

    if (lastName === "")
      error += "Last name is required\n"

    if (age <= 0)
      error += "Age is required\n"

    if (error !== "") {
      alert(error)
      return
    }

    const dt = [...data]
    const newObject = {
      id: data.length + 1,
      firstName: firstName,
      lastName: lastName,
      age: age,
    }

    dt.push(newObject)
    setData(dt)
    handleclear()
  }

  const handleupdate = () => {
    const updatedData = data.map((employee) => {
      if (employee.id === id) {
      return {
      ...employee,
      firstName: firstName,
      lastName: lastName,
      age: age
      }
      }
      return employee
    })
    setData(updatedData)
    handleclear()
  }

  const handleclear = () => {
    setFirstName("")
    setLastName("")
    setAge("")
    setId(0)
    setIsUpdate(false)
  }

  return (
    <>
    <div className='App'>
    <div style={{ display: "flex", justifyContent: "center", marginTop: "40px", gap: "20px", padding: "20px" }}>
    <div>
    <label style={{ margin: "5px" }}>First Name</label>
    <input
    type="text"
    placeholder='Enter first name'
    style={{ height: "35px", borderRadius: "5px", border: "1px solid gray" }}
    value={firstName}
    onChange={(e) => setFirstName(e.target.value)}
    />
    </div>

    <div>
    <label style={{ margin: "5px" }}>Last Name</label>
    <input
    type="text"
    placeholder='Enter last name'
    style={{ height: "35px", borderRadius: "5px", border: "1px solid gray" }}
    value={lastName}
    onChange={(e) => setLastName(e.target.value)}
    />
    </div>

          
          
    <div>
    <label style={{ margin: "5px" }}>Age</label>
    <input
    type="number"
    placeholder='Enter age'
    style={{ height: "35px", borderRadius: "5px", border: "1px solid gray" }}
    value={age}
    onChange={(e) => setAge(e.target.value)}
    />
    </div>

              <div>
              {!isUpdate ?
              <button
                className='btn btn-primary me-2'
                style={{ marginBottom: "15px" }}
                onClick={handlesave}
              >
                Save
              </button>
              :
              <button
                className='btn btn-primary me-2'
                style={{ marginBottom: "15px" }}
                onClick={handleupdate}
              >
                Update
              </button>
              }

            <button
              className='btn btn-danger'
              style={{ marginBottom: "15px" }}
              onClick={handleclear}
            >
            Clear
            </button>
            </div>
            </div>

        <table className='table table-hover table-bordered mt-10 p-5 align-middle text-center'>
          <thead>
            <tr>
              <th>S. No.</th>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((employee, index) => (
              <tr key={employee.id}>
                <td>{index + 1}</td>
                <td>{employee.id}</td>
                <td>{employee.firstName}</td>
                <td>{employee.lastName}</td>
                <td>{employee.age}</td>
                <td>
                  <button className='btn btn-primary me-2' onClick={() => handleEdit(employee.id)}>Edit</button>
                  <button className='btn btn-danger' onClick={() => handleDelete(employee.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
export default App

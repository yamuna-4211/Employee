
import { useState } from 'react'
import './App.css'

function App() {
  // Static employee data
  const [employees, setEmployees] = useState([
    {
      id: 1,
      firstName: 'Yamuna',
      lastName: 'Buragadda',
      email: 'yamuna@gmail.com'
    },
    {
      id: 2,
      firstName: 'Rahul',
      lastName: 'Kumar',
      email: 'rahul@gmail.com'
    },
    {
      id: 3,
      firstName: 'Priya',
      lastName: 'Sharma',
      email: 'priya@gmail.com'
    }
  ])

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: ''
  })

  const [editingId, setEditingId] = useState(null)
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [errors, setErrors] = useState({})
  const [showForm, setShowForm] = useState(false)

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setForm({
      ...form,
      [name]: value
    })
  }

  // Validate form
  const validateForm = () => {
    let newErrors = {}

    if (!form.firstName.trim()) {
      newErrors.firstName = 'First name is required'
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = 'Last name is required'
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address'
    }

    const duplicateEmail = employees.some(
      (emp) =>
        emp.email.toLowerCase() === form.email.trim().toLowerCase() &&
        emp.id !== editingId
    )

    if (duplicateEmail) {
      newErrors.email = 'Email already exists'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  // Add or Update Employee
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) return

    if (editingId !== null) {
      setEmployees(
        employees.map((emp) =>
          emp.id === editingId
            ? { ...emp, ...form, firstName: form.firstName.trim(),
                lastName: form.lastName.trim(), email: form.email.trim() }
            : emp
        )
      )
      alert('Employee updated successfully!')
    } else {
      
const newEmployee = {
  id: employees.length > 0
    ? Math.max(...employees.map(emp => emp.id)) + 1
    : 1,
  firstName: form.firstName.trim(),
  lastName: form.lastName.trim(),
  email: form.email.trim()
}


      setEmployees([...employees, newEmployee])
      alert('Employee added successfully!')
    }

    resetForm()
  }

  // Open Add Form
  const handleAdd = () => {
    setForm({ firstName: '', lastName: '', email: '' })
    setEditingId(null)
    setErrors({})
    setShowForm(true)
    setSelectedEmployee(null)
  }

  // Open Edit Form
  const handleEdit = (employee) => {
    setForm({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email
    })

    setEditingId(employee.id)
    setErrors({})
    setShowForm(true)
    setSelectedEmployee(null)
  }

  // Delete Employee
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this employee?'
    )

    if (confirmDelete) {
      setEmployees(employees.filter((emp) => emp.id !== id))
      setSelectedEmployee(null)
    }
  }

  // Reset Form
  const resetForm = () => {
    setForm({ firstName: '', lastName: '', email: '' })
    setEditingId(null)
    setErrors({})
    setShowForm(false)
  }

  return (
    <div className="app-container">
      <nav className="navbar navbar-dark bg-primary px-4">
        <span className="navbar-brand fw-bold">
          Employee Management System
        </span>
      </nav>

      <div className="container mt-5">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold">Employee List</h2>
            <p className="text-muted">
              Manage your employee records
            </p>
          </div>

          <button className="btn btn-primary" onClick={handleAdd}>
            + Add Employee
          </button>
        </div>

        {/* Add / Update Form */}
        {showForm && (
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-primary text-white">
              {editingId !== null ? 'Update Employee' : 'Add New Employee'}
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="Enter first name"
                  />
                  {errors.firstName && (
                    <div className="invalid-feedback">
                      {errors.firstName}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Enter last name"
                  />
                  {errors.lastName && (
                    <div className="invalid-feedback">
                      {errors.lastName}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">Email ID</label>
                  <input
                    type="email"
                    name="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                  />
                  {errors.email && (
                    <div className="invalid-feedback">
                      {errors.email}
                    </div>
                  )}
                </div>

                <button type="submit" className="btn btn-success me-2">
                  {editingId !== null ? 'Update Employee' : 'Save Employee'}
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        )}

        {/* View Employee Details */}
        {selectedEmployee && (
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-info text-white">
              Employee Details
            </div>
            <div className="card-body">
              <p><strong>ID:</strong> {selectedEmployee.id}</p>
              <p><strong>First Name:</strong> {selectedEmployee.firstName}</p>
              <p><strong>Last Name:</strong> {selectedEmployee.lastName}</p>
              <p><strong>Email:</strong> {selectedEmployee.email}</p>

              <button
                className="btn btn-secondary"
                onClick={() => setSelectedEmployee(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Employee Table */}
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover table-bordered align-middle">
                <thead className="table-primary">
                  <tr>
                    <th>ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email ID</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.length > 0 ? (
                    employees.map((employee) => (
                      <tr key={employee.id}>
                        <td>{employee.id}</td>
                        <td>{employee.firstName}</td>
                        <td>{employee.lastName}</td>
                        <td>{employee.email}</td>
                        <td>
                          <button
                            className="btn btn-info btn-sm me-1 mb-1"
                            onClick={() => {
                              setSelectedEmployee(employee)
                              setShowForm(false)
                            }}
                          >
                            View
                          </button>

                          <button
                            className="btn btn-warning btn-sm me-1 mb-1"
                            onClick={() => handleEdit(employee)}
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-danger btn-sm mb-1"
                            onClick={() => handleDelete(employee.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center text-muted">
                        No employees found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="text-muted mb-0">
              Total Employees: {employees.length}
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App


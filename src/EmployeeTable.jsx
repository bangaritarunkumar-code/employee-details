import EmployeeRow from './EmployeeRow.jsx'

function EmployeeTable({ employees }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Employee ID</th>
          <th>Name</th>
          <th>Designation</th>
          <th>Department</th>
          <th className="salary">Salary (per month)</th>
        </tr>
      </thead>
      <tbody>
        {employees.length === 0 ? (
          <tr><td colSpan="5">No employee records found.</td></tr>
        ) : (
          employees.map(emp => <EmployeeRow key={emp.id} {...emp} />)
        )}
      </tbody>
    </table>
  )
}

export default EmployeeTable

function EmployeeRow({ id, name, designation, department, salary }) {
  return (
    <tr>
      <td>{id}</td>
      <td>{name}</td>
      <td>{designation}</td>
      <td>{department}</td>
      <td className="salary">₹{salary.toLocaleString('en-IN')}</td>
    </tr>
  )
}

export default EmployeeRow

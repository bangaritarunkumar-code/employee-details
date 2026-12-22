import { createRoot } from 'react-dom/client'
import EmployeeTable from './EmployeeTable.jsx'
import employees from './data.js'
import './style.css'

function App() {
  return (
    <main>
      <h1>Employee Details</h1>
      <p>Total employees: {employees.length}</p>
      <div className="scroll">
        <EmployeeTable employees={employees} />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)

import Api from '../auth/Api';
import React, { useEffect, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'

const SearchEmp = () => {

    const {keyword} = useParams();
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        Api.get(`/emp/search/${keyword}`).then((result) => {
            setEmployees(result.data || []);
        }).catch((err) => {
            console.log(err);
        })
    },[keyword]);

  return (
    <>

    <div className="dashboard-page">
        <div className="dashboard-panel">

            <h3 className="dashboard-title text-center">
                Search Results
            </h3>

            {employees.length === 0 ? (
                <p className="text-center text-muted py-4">
                    No Employees Found
                </p>
            ) : (
                <div className="table-responsive">
                    <table className="table ems-table">
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Username</th>
                                <th>Age</th>
                                <th>Phone</th>
                                <th>Email</th>
                                <th>Salary</th>
                                <th>Department</th>
                                <th>Address</th>
                                <th>Job Title</th>
                                <th>Type</th>
                                <th>Shift</th>
                            </tr>
                        </thead>

                        <tbody>
                            {employees.map((emp) => (
                                <tr key={emp.empId}>
                                    <td>{emp.empId}</td>
                                    <td>{emp.empFirstName}</td>
                                    <td>{emp.empLastName}</td>
                                    <td>{emp.empUsername}</td>
                                    <td>{emp.empAge}</td>
                                    <td>{emp.empPhone}</td>
                                    <td>{emp.empEmail}</td>
                                    <td>{emp.empSalary}</td>
                                    <td>{emp.department?.deptName || 'Unassigned'}</td>
                                    <td>{emp.empAddress}</td>
                                    <td>{emp.empJobTitle}</td>
                                    <td>{emp.empType}</td>
                                    <td>{emp.empShift}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div className="mt-4">
                <NavLink className="btn btn-outline-primary" to="/">
                    Back to Employees
                </NavLink>
            </div>

        </div>
    </div>
        
    </>
  )
}

export default SearchEmp
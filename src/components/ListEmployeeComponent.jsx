import React, { useEffect, useState } from 'react';
import { getAllEmployees } from '../services/EmployeeService';

const ListEmployeeComponent = () => {

   const [employees, setEmployees] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   function fetchEmployees() {
      setLoading(true);
      getAllEmployees()
         .then(response => {
            setEmployees(response.data);
            setError(null);
         })
         .catch(err => {
            console.error(err);
            setError("An error occured: " + err);
         })
         .finally(() => setLoading(false))
   }

   useEffect(() => fetchEmployees(), [])

   return (
      <div className='container'>
         <h2 className='text-center'>List of Employees</h2>

         {/* Table */}
         {
            <table className='table table-striped table-bordered'>
               <thead>
                  <tr>
                     <th>ID</th>
                     <th>First Name</th>
                     <th>Last Name</th>
                     <th>Email</th>
                  </tr>
               </thead>
               <tbody>
                  {!loading && !error &&
                     employees.map(employee =>
                        <tr key={employee.id}>
                           <td>{employee.id}</td>
                           <td>{employee.firstName}</td>
                           <td>{employee.lastName}</td>
                           <td>{employee.email}</td>
                        </tr>
                     )
                  }
               </tbody>
            </table>
         }

         {/* Loading Spinner */}
         {loading &&
            <div className="text-center my-3">
               <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
               </div>
            </div>
         }

         {/* Error message */}
         {!loading && error &&
            <p className='alert alert-danger' role='alert'>
               {error}
               <button className='btn btn-secondary ms-3' onClick={fetchEmployees}>Retry</button>
            </p>
         }

      </div>
   )
}

export default ListEmployeeComponent
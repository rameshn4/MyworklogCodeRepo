
import axios from 'axios';
import React, { useEffect } from 'react';  
import { Link, useNavigate } from 'react-router-dom';

function Home() {
    const [users, setUsers] = React.useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        // Fetch user data from an API or database
        // Example: fetch('/api/users').then(response => response.json()).then(data => setUsers(data));
        axios.get('http://localhost:3000/Users')
          .then(res => {
            console.log(res.data);
            setUsers(res.data);
          })
          .catch(error => {
            console.error('There was an error fetching the users!', error);
          });
    }, []);

    const handleDelete = (id) => {
    
    const confirmDelete = window.confirm('Are you sure you want to delete this user?');
    if (confirmDelete) {
      axios.delete(`http://localhost:3000/Users/${id}`)
        .then(res => {
          console.log('User deleted successfully:', res.data);
          // Update the local state to remove the deleted user
          setUsers(prevUsers => prevUsers.filter(user => user.id !== id));
          navigate('/');
        })
        .catch(error => {
          console.error('There was an error deleting the user!', error);
        });
    }
  };



  return (
    <div className='d-flex  flex-coloumn justify-content-center align-items-center bg-light vh-100'>
      <h1>List of users</h1>
      <div className='w-75 rounded bg-white border shadow p-4'>
        <div>
          <Link to="/create" className='btn btn-success'>Add +</Link>
        
        </div>
        <table className='table table-striped'>
            <thead>
                <tr>        
                    <th>ID</th>
                    <th>Name</th>
                    <th>Country</th>  
                    <th>Comment</th>
                    <th>TandC</th>
                </tr>
            </thead>
            <tbody>
                {users.map(user => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.country}</td>
                        <td>{user.comment}</td>
                        <td>{user.tandc ? 'Accepted' : 'Declined'}</td>
                        <td>
                          <Link to={`/read/${user.id}`} className='btn btn-info'>Read</Link>
                        </td>
                       <td>
                        <Link to={`/update/${user.id}`} className='btn btn-warning'>Edit</Link>
                        </td>
                        <td>
                          <button onClick={() => handleDelete(user.id)} className='btn btn-danger'>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  )

  
}

export default Home
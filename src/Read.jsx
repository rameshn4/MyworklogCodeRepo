import axios from 'axios';
import React from 'react';
import { Link, useParams } from 'react-router-dom';

function Read(){
    const { id } = useParams();
    const [data, setData] = React.useState(null);

    React.useEffect(() => {
        // Fetch user data based on the id
        // Example: fetch(`http://localhost:3000/Users/${id}`).then(response => response.json()).then(data => setData(data));
        axios.get(`http://localhost:3000/Users/${id}`)
          .then(res => {
            console.log(res.data);
            setData(res.data);
          })
          .catch(error => {
            console.error('There was an error fetching the user!', error);
          });
    }, [id]);
    return (
        <div>
            <h1>Read User</h1>
            {data ? (
                <div>
                    <p>ID: {data.id}</p>
                    <p>Name: {data.name}</p>
                    <p>Country: {data.country}</p>
                    <p>Comment: {data.comment}</p>
                    <p>TandC: {data.tandc ? 'Accepted' : 'Declined'}</p>
                    <Link to='/' className='btn btn-primary'>Back</Link>
                    <Link to={`/update/${data.id}`} className='btn btn-warning ms-2'>Edit</Link>    
                </div>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    )
}

     

export default Read;

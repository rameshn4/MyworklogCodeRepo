import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';


function Update(){
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = React.useState({
        name: '',
        country: '',
        comment: '',
        tandc: false
    });

    useEffect(() => {
        // Fetch user data based on the id
        // Example: fetch(`http://localhost:3000/Users/${id}`).then(response => response.json()).then(data => setData(data));
        axios.get(`http://localhost:3000/Users/${id}`)
          .then(res => {
              setFormData(res.data);
          });
    }, [id]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you can handle the form submission, e.g., send the data to an API
        console.log(formData);
        axios.put(`http://localhost:3000/Users/${id}`, formData)
          .then(res => {
            console.log('User updated successfully:', res.data);
            navigate('/');
          })
          .catch(error => {
            console.error('There was an error updating the user!', error);
          });
    };
    return (
         <div>
            <div>
            <h1>Update user</h1>
            <form onSubmit={handleSubmit}>
                <div className='mb-2'>
                    <label className='form-label' htmlFor='name'>Name</label>
                    <input type="text" name='name' placeholder='enter name' className='form-control' value={formData.name} onChange={handleChange} />

                </div>
                <div className='mb-2'>
                    <label className='form-label' htmlFor='country'>Country</label>
                    <input type="text" name='country' placeholder='enter country' className='form-control' onChange={handleChange} value={formData.country} />
                </div>
                <div className='mb-2'>
                    <label className='form-label' htmlFor='comment'>Comment</label>
                    <input type="text" name='comment' placeholder='enter comment' className='form-control' onChange={handleChange} value={formData.comment} />
                </div>
                <div className='mb-2'>
                    <label className='form-label' htmlFor='tandc'>Terms and Conditions</label>
                    <input type="checkbox" name='tandc' className='form-check-input' onChange={handleChange} checked={formData.tandc} />
                </div>
                <button type='submit' className='btn btn-primary'>Update</button>
                <Link to='/' className='btn btn-danger ms-2'>Back</Link>
            </form>
            </div>
            </div>

    )
}

export default Update;

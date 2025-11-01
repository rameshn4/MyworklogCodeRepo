import axios from 'axios';
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Create(){
    const [formData, setFormData] = React.useState({
        name: '',
        country: '',
        comment: '',
        tandc: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }));
    };
const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you can handle the form submission, e.g., send the data to an API
        axios.post('http://localhost:3000/Users', formData)
          .then(res => {
            console.log('User added successfully:', res.data);
            navigate('/');
          })
          .catch(err => {
            console.error('Error adding user:', err);
          });
    };
    return (
        <div>
            <div>
            <h1>Add user</h1>
            <form onSubmit={handleSubmit}>
                <div className='mb-2'>
                    <label className='form-label' htmlFor='name'>Name</label>
                    <input type="text" name='name' placeholder='enter name' className='form-control' onChange={handleChange} value={formData.name} />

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
                <button type='submit' className='btn btn-primary'>Submit</button>
                <Link to='/' className='btn btn-danger ms-2'>Back</Link>
            </form>
            </div>
            </div>
    )
}

export default Create;

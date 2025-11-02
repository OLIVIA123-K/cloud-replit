import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logIn, signUp } from '../../actions/AuthAction';
import './Auth.css';
import Logo from '../../Img/logo.png';

const Auth = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [data, setData] = useState({ 
        firstname: "", 
        lastname: "", 
        email: "", 
        password: "", 
        confirmpass: "" 
    });
    const [confirmPass, setConfirmPass] = useState(true);
    const dispatch = useDispatch();
    const loading = useSelector((state) => state.authReducer.loading);
    const error = useSelector((state) => state.authReducer.error);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isSignUp) {
            // For sign up
            if (data.password !== data.confirmpass) {
                setConfirmPass(false);
                return;
            }
            dispatch(signUp(data, navigate));
        } else {
            // For login
            dispatch(logIn(data, navigate));
        }
    };

    const resetForm = () => {
        setData({
            firstname: "",
            lastname: "",
            email: "",
            password: "",
            confirmpass: ""
        });
        setConfirmPass(true);
    };

    return (

        <div className='Auth'>
            <div className='a-left'>
                <img src={Logo} alt="Logo" />
                <div className='Webname'>
                    <h1>ZKC Media</h1>
                    <h6>Explore the ideas throughout the world</h6>
                </div>
            </div>

            <div className='a-right'>
                <form className='infoForm authForm' onSubmit={handleSubmit}>
                    <h3>{isSignUp ? 'Sign Up' : 'Log In'}</h3>

                    {isSignUp && (
                        <div>
                            <input 
                                type='text' 
                                placeholder='First Name' 
                                className='infoInput' 
                                name='firstname' 
                                onChange={handleChange} 
                                value={data.firstname} 
                                required
                            />
                            <input 
                                type='text' 
                                placeholder='Last Name' 
                                className='infoInput' 
                                name='lastname' 
                                onChange={handleChange} 
                                value={data.lastname} 
                                required
                            />
                        </div>
                    )}

                    <div>
                        <input 
                            type='email' 
                            className='infoInput' 
                            name='email' 
                            placeholder='Email' 
                            onChange={handleChange} 
                            value={data.email} 
                            required
                        />
                    </div>

                    <div>
                        <input 
                            type='password' 
                            className='infoInput' 
                            name='password' 
                            placeholder='Password' 
                            onChange={handleChange} 
                            value={data.password} 
                            required
                            minLength='6'
                        />
                        {isSignUp && (
                            <input 
                                type='password' 
                                className='infoInput' 
                                name='confirmpass' 
                                placeholder='Confirm Password' 
                                onChange={handleChange} 
                                value={data.confirmpass} 
                                required
                            />
                        )}
                    </div>

                    <span style={{ display: confirmPass ? 'none' : 'block', color: 'red', fontSize: '12px' }}>
                        *Passwords do not match
                    </span>

                    {error && (
                        <span style={{ color: 'red', fontSize: '12px', display: 'block', margin: '5px 0' }}>
                            {error}
                        </span>
                    )}

                    <div>
                        <span 
                            style={{ fontSize: '12px', cursor: 'pointer' }} 
                            onClick={() => {
                                resetForm();
                                setIsSignUp(!isSignUp);
                            }}
                        >
                            {isSignUp ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
                        </span>
                        <button 
                            className='button infoButton' 
                            type='submit' 
                            disabled={loading}
                        >
                            {loading ? 'Loading...' : isSignUp ? 'Sign Up' : 'Log In'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Auth;

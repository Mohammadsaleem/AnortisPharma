import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import {
    Avatar, Button, Checkbox, FormControlLabel, Grid, Link,
    Paper, TextField, Typography
} from "@material-ui/core";
import LockOutlinedIcon from '@material-ui/icons/LockOutlined';
import axios from 'axios';

const Login = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [signupData, setSignupData] = useState({ username: '', password: '', email: '' });
    const [showSignup, setShowSignup] = useState(false);
    const [signupError, setSignupError] = useState('');
    const handleSignupChange = e => {
        setSignupData({ ...signupData, [e.target.name]: e.target.value });
    };
    const handleSignupSubmit = async e => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/register', signupData, {
                withCredentials: true
            });
            alert('Signup successful');
            setShowSignup(false);
            setSignupData({ username: '', password: '', email: '' });
            setSignupError('');
        } catch (err) {
            if (err.response && err.response.data && err.response.data.message) {
                setSignupError(err.response.data.message);
            } else {
                setSignupError('Signup failed');
            }
        }
    };
    const handleChange = e => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

const handleSubmit = async e => {
    e.preventDefault();
    try {
        const res = await axios.post('http://localhost:5000/login', credentials, {
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (res.status === 200) {
            alert('Login successful');
            console.log(res.data);
            setError('');
            navigate('/dashboard');
        } else {
            setError('Login failed: Unauthorized');
        }
    } catch (err) {
        if (err.response && err.response.status === 401) {
            setError('Login failed: Unauthorized. Please check your username and password.');
        } else {
            setError('Login failed');
        }
        console.error(err.response?.data || err.message); // log for debugging
    }
};


    const paperStyle = { padding: 20, height: '70vh', width: 300, margin: "40px auto" };
    const avatarStyle = { backgroundColor: '#1bbd7e' };
    const btnStyle = { margin: '20px 0', backgroundColor: '#1bbd7e', color: 'white' };

    return (
        <Grid>
            <Paper elevation={10} style={paperStyle}>
                <Grid align='center'>
                    <Avatar style={avatarStyle}><LockOutlinedIcon /></Avatar>
                    <Typography variant="h5" style={{ margin: '20px 0' }}>
                        {showSignup ? "Sign Up" : "Sign In"}
                    </Typography>
                </Grid>
                {!showSignup ? (
                    <form onSubmit={handleSubmit}>
                        <TextField
                            label='Username'
                            name='username'
                            value={credentials.username}
                            onChange={handleChange}
                            placeholder='Enter username'
                            fullWidth
                            required
                            margin="normal"
                        />
                        <TextField
                            label='Password'
                            name='password'
                            type='password'
                            value={credentials.password}
                            onChange={handleChange}
                            placeholder='Enter password'
                            fullWidth
                            required
                            margin="normal"
                        />
                        <FormControlLabel
                            control={<Checkbox color="primary" />}
                            label="Remember me"
                        />
                        <Button type="submit" fullWidth variant="contained" style={btnStyle}>Sign In</Button>
                        {error && <Typography color="error">{error}</Typography>}
                        <Typography style={{ marginTop: 10 }}>
                            <Link href="#">Forgot password?</Link>
                        </Typography>
                        <Typography style={{ marginTop: 10 }}>
                            Don’t have an account?
                            <Link href="#" onClick={e => { e.preventDefault(); setShowSignup(true); }}> Sign Up</Link>
                        </Typography>
                    </form>
                ) : (
                    <form onSubmit={handleSignupSubmit}>
                        <TextField
                            label='Username'
                            name='username'
                            value={signupData.username}
                            onChange={handleSignupChange}
                            placeholder='Enter username'
                            fullWidth
                            required
                            margin="normal"
                        />
                        <TextField
                            label='Email'
                            name='email'
                            value={signupData.email}
                            onChange={handleSignupChange}
                            placeholder='Enter email'
                            fullWidth
                            required
                            margin="normal"
                        />
                        <TextField
                            label='Password'
                            name='password'
                            type='password'
                            value={signupData.password}
                            onChange={handleSignupChange}
                            placeholder='Enter password'
                            fullWidth
                            required
                            margin="normal"
                        />
                        <Button type="submit" fullWidth variant="contained" style={btnStyle}>Sign Up</Button>
                        {signupError && <Typography color="error">{signupError}</Typography>}
                        <Typography style={{ marginTop: 10 }}>
                            Already have an account?
                            <Link href="#" onClick={e => { e.preventDefault(); setShowSignup(false); }}> Sign In</Link>
                        </Typography>
                    </form>
                )}
            </Paper>
        </Grid>
    );
};

export default Login;

import React, { useState } from 'react';
import styles from "./register.module.css";
import { Link, useNavigate } from 'react-router-dom';
import { useRegisterUserMutation } from '../../api/AuthApi.jsx';

const Register = () => {
    const userProfile = {
        userName: "",
        email: "",
        password: ""
    };
    const [user, setUser] = useState(userProfile);
    const [postData, { isLoading, isError, isSuccess }] = useRegisterUserMutation();
    const navigate = useNavigate();
    const [errorMsg, setErrorMsg] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;
        setUser((prevUser) => ({ ...prevUser, [name]: value.trim() }));
    };

    async function handleRegister(e) {
        e.preventDefault();
        setErrorMsg("");
        try {
            let response = await postData(user).unwrap();
            if (response) {
                setTimeout(() => navigate('/urlshortner', { replace: true }), 1200);
            }
        } catch (error) {
            setErrorMsg("Registration failed. Please check your details and try again.");
        }
    }

    return (
        <div className={styles.registerBg}>
            <div className={styles.registerCard}>
                <div className={styles.logoArea}>
                    <img src="/urlimage.webp" alt="Logo" className={styles.logoImg} />
                </div>
                <h2 className={styles.registerTitle}>Create Account</h2>
                <form className={styles.registerForm} onSubmit={handleRegister}>
                    <input
                        name="userName"
                        type="text"
                        autoComplete="username"
                        onChange={handleChange}
                        placeholder="Username"
                        className={styles.input}
                        required
                    />
                    <input
                        name="email"
                        type="email"
                        autoComplete="email"
                        onChange={handleChange}
                        placeholder="Email address"
                        className={styles.input}
                        required
                    />
                    <input
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        onChange={handleChange}
                        placeholder="Password"
                        className={styles.input}
                        required
                    />
                    <button type="submit" className={styles.registerButton} disabled={isLoading}>
                        {isLoading ? "Registering..." : "Register"}
                    </button>
                </form>
                {errorMsg && <div className={styles.errorMsg}>{errorMsg}</div>}
                <div className={styles.linkToLogin}>
                    <span>Already have an account?</span>
                    <Link to="/login" className={styles.login_tag}>Login</Link>
                </div>
            </div>
        </div>
    );
};
export default Register;
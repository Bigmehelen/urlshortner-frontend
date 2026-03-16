import React, { useState } from 'react';
import styles from "./login.module.css";
import { Link, useNavigate } from 'react-router-dom';
import { useLoginUserMutation } from '../../api/AuthApi';

const Login = () => {
    const userProfile = {
        email: "",
        password: ""
    };
    const [user, setUser] = useState(userProfile);
    const [postData, { isLoading, isError, isSuccess }] = useLoginUserMutation();
    const navigate = useNavigate();
    const [errorMsg, setErrorMsg] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;
        setUser((prevUser) => ({ ...prevUser, [name]: value.trim() }));
    };

    async function handleLogin(e) {
        e.preventDefault();
        setErrorMsg("");
        try {
            let response = await postData(user).unwrap();
            if (response) {
                setTimeout(() => navigate('/urlshortner', { replace: true }), 1200);
            }
        } catch (error) {
            setErrorMsg("Invalid email or password. Please try again.");
        }
    }

    return (
        <div className={styles.loginBg}>
            <div className={styles.loginCard}>
                <div className={styles.logoArea}>
                    <img src="/urlimage.webp" alt="Logo" className={styles.logoImg} />
                </div>
                <h2 className={styles.loginTitle}>Sign In</h2>
                <form className={styles.loginForm} onSubmit={handleLogin}>
                    <input
                        name="email"
                        type="email"
                        autoComplete="username"
                        onChange={handleChange}
                        placeholder="Email address"
                        className={styles.input}
                        required
                    />
                    <input
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        onChange={handleChange}
                        placeholder="Password"
                        className={styles.input}
                        required
                    />
                    <button type="submit" className={styles.loginButton} disabled={isLoading}>
                        {isLoading ? "Signing in..." : "Login"}
                    </button>
                </form>
                {errorMsg && <div className={styles.errorMsg}>{errorMsg}</div>}
                <div className={styles.linkToRegister}>
                    <span>Don't have an account?</span>
                    <Link to="/register" className={styles.register_tag}> Create  an Acount </Link>
                </div>
            </div>
        </div>
    );
};
export default Login;
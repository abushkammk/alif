import React, { createContext, useState, useContext, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    
    // При загрузке приложения, проверяем токен в localStorage
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                if (decoded.exp * 1000 > Date.now()) {
                    setUser({ name: decoded.name, email: decoded.email });
                } else {
                    localStorage.removeItem('token'); // Токен просрочен
                }
            } catch (error) {
                console.error("Invalid token on initial load:", error);
                localStorage.removeItem('token');
            }
        }
    }, []);

    const login = (token) => {
        try {
            const decoded = jwtDecode(token);
            setUser({ name: decoded.name, email: decoded.email });
            localStorage.setItem('token', token);
        } catch (error) {
            console.error("Failed to decode token on login:", error);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
    };

    const value = { user, login, logout };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
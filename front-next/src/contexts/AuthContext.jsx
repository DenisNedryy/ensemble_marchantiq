"use client";

import { createContext, useContext, useReducer } from "react";

const initialState = {
    isConnected: false
};

function authReducer(state, action) {
    switch (action.type) {
        case "SET_USER":
            return { ...state, isConnected: true };
        case "LOGOUT":
            return { ...state, isConnected: false };
        default:
            return state;
    }
}

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [state, dispatch] = useReducer(authReducer, initialState);

    return (
        <AuthContext.Provider value={{ state, dispatch }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
import { createContext, useContext, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
    authUser: User | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
    user: User; 
}

export const AuthProvider = ({ children, user }: AuthProviderProps) => {
    return (
        <AuthContext.Provider value={{ authUser: user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthUser = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuthUser debe ser usado dentro de un AuthProvider. ¿Estás fuera de /admin o no estás logueado?');
    }
    return context;
};
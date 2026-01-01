// PrivateRoute.jsx
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    
    // Eğer token yoksa (yani çıkış yapılmışsa), login'e zorla yönlendir
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    
    return children;
};

export default PrivateRoute;
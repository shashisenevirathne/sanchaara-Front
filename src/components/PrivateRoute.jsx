import { Navigate } from 'react-router-dom';
     import jwtDecode from 'jwt-decode';

     function PrivateRoute({ element, isAdminRoute }) {
       const token = localStorage.getItem('token');
       if (!token) return <Navigate to="/login" />;

       if (isAdminRoute) {
         try {
           const decoded = jwtDecode(token);
           if (!decoded.isAdmin) return <Navigate to="/" />;
         // eslint-disable-next-line no-unused-vars
         } catch (err) {
           return <Navigate to="/login" />;
         }
       }

       return element;
     }

     export default PrivateRoute;
import { Outlet } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // For now, just render the children. Add authentication logic later if needed.
  return children;
};

export default ProtectedRoute;

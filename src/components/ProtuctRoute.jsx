import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";


const ProtuctRoute = ({children}) => {

 const { login } = useContext(AuthContext);
 if (!login){
    return <Navigate to="/Login" replace/>;
 }
 return children;
};

export default ProtuctRoute;
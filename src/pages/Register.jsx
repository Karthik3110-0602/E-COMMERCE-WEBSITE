import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password) return;

    register({ name, email, password });
    navigate("/login");
  };

  return (
    <div className="min-h-screen  justify-center bg-gray-50 ">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        
        <div className="text-center mb-6"  style={{textAlign:"center"}}>
          <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
          <p className="text-gray-500 mt-1">Join us and start shopping</p>
        </div>

        
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div  style={{textAlign:"center"}}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input style={{marginLeft:"10px"}}
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="
                w-full px-4 py-2
                border rounded-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
            />
          </div>

          
          <div  style={{textAlign:"center" ,paddingTop:"20px"}}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input style={{marginLeft:"10px"}}
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full px-4 py-2
                border rounded-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
            />
          </div>

          
          <div  style={{textAlign:"center",paddingTop:"20px"}}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input style={{marginLeft:"10px"}}
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full px-4 py-2
                border rounded-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
            />
          </div>

          <div  style={{textAlign:"center" ,paddingTop:"20px"}}>
          <button style={{border:"10px", margin:"2px",backgroundColor:"blue",color:"white"}}
            type="submit"
            // className="
            //   w-full py-2.5
            //   bg-blue-600 text-white
            //   rounded-lg font-medium
            //   hover:bg-blue-700
            //   transition
            // "
          >
            Create Account
          </button>
          </div>
        </form>

        <div  style={{textAlign:"center" ,paddingTop:"20px"}}>
        <p className="text-sm text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
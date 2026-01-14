import { Link } from "react-router-dom";
import { useState } from "react";

function NavBar() {
  const [showAccount, setShowAccount] = useState(false);

  return (
    <nav style={{display:"flex", backgroundColor:"yellow",borderBottom: "2px solid #ffc107"}}>
        <h2>E-COMMERCE</h2><h3 style={{paddingLeft:"150px"}}> <Link style={{textDecoration:"none",color:"black"}} to="/">Product</Link></h3>
        <div>
         <div
          style={{ marginLeft: "340px", position: "relative" }}
          onMouseEnter={() => setShowAccount(true)}
          onMouseLeave={() => setShowAccount(false)}
        >
          {/* <div>
            <img src={logo} alt="E-Commerce Logo" width="150" />
          </div> */}
          <h3 style={{ cursor: "pointer",paddingLeft:"270px" }}>Account ▾</h3>

          {showAccount && (
            <div
              style={{

               marginLeft:"270px",
                position: "absolute",
                left:"0px",
                top: "35px",
                left: "0",
                backgroundColor: "white",
                border: "0px solid #ccc",
                borderRadius: "5px",
                width: "120px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
              }}
            >
              <Link
                to="/Login"
                style={{
                    paddingLeft:"270px",
                  display: "block",
                  padding: "8px",
                  textDecoration: "none",
                  color: "black"
                }}
              >
                Login
              </Link>

              <Link
                to="/Register"
                style={{
                  display: "block",
                  padding: "8px",
                  textDecoration: "none",
                  color: "black"
                }}
              >
                Register
              </Link>
               <button>LogOut
                
               </button>
            </div>
          )}
        </div>

        </div>
        <h3 style={{paddingLeft:"100px"}}><Link style={{textDecoration:"none",color:"black"}} to="/cart">Cart</Link></h3>

       
      
      </nav>
  );
}

export default NavBar;

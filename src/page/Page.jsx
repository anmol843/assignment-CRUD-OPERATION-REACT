import React from "react";
import { Link, useLocation } from "react-router-dom";

const Page = () => {
  const location = useLocation();

  return (
    <div>
      <button style={{color:"black", fontSize:"20px", fontWeight:"bold"}}>
        {location.pathname === "/" ? (
          <Link to="/Form">CRUD</Link>
        ) : (
          <Link to="/">Back</Link>
        )}
      </button>
    </div>
  );
};

export default Page;

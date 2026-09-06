import { Navigate, useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function ProtectedRoute({ children }) {

  const location = useLocation();

  const token = localStorage.getItem(
    "campushub_token"
  );


  // NO TOKEN

  if (!token) {

    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname
        }}
      />
    );

  }


  try {

    const decoded =
      jwtDecode(token);


    // TOKEN EXPIRED

    if (
      decoded.exp &&
      decoded.exp * 1000 <
        Date.now()
    ) {

      localStorage.removeItem(
        "campushub_token"
      );

      localStorage.removeItem(
        "campushub_user"
      );


      return (
        <Navigate
          to="/login"
          replace
          state={{
            from:
              location.pathname
          }}
        />
      );

    }

  } catch (error) {

    // INVALID TOKEN

    localStorage.removeItem(
      "campushub_token"
    );

    localStorage.removeItem(
      "campushub_user"
    );


    return (
      <Navigate
        to="/login"
        replace
        state={{
          from:
            location.pathname
        }}
      />
    );

  }


  return children;

}
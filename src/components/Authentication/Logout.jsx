import { useEffect } from "react";
import { logout } from "../../Services/userServices";

const Logout = () => {
  useEffect(() => {
    logout();
    window.location.assign("/");
  }, []);

  return null;
};

export default Logout;

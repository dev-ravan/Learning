import { useContext } from "react";
import UserContext from "./UserContext";

function UserProfile() {
  const user = useContext(UserContext);

  return (
    <>
      <h2>{user.name}</h2>
      <p>{user.role}</p>
    </>
  );
}

export default UserProfile;
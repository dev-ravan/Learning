import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <>
      <h1>404</h1>
      <p>Page Not Found</p>

      <button onClick={() => navigate("/")}>
        Go Home
      </button>
    </>
  );
}
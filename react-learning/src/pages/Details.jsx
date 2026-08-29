import { useParams,useLocation,useNavigate } from "react-router-dom";
function Details() {
 const {id} = useParams()
 const location = useLocation()
 const navigate = useNavigate()
 const params = new URLSearchParams(location.search)
const name = params.get("name");
const age = params.get("age");
const email = params.get("email");

const handleGoBack=()=>{
    navigate(-1)
}

  return (
    <div>
      <h1>User Detail</h1>
      <h2>ID: {id}</h2>
      <h2>Name: {name}</h2>
      <h2>Age: {age}</h2>
      <h2>Email: {email}</h2>
      <button onClick={handleGoBack}>Go Back</button>
    </div>
  )
}

export default Details

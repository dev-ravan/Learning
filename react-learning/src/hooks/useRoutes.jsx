import { useContext } from "react"
import RouteContext from "../context/RouteContext"

const useRouter = () => {
  const context = useContext(RouteContext)  
  if(!context){return}
  return context;
  
}

export default useRouter
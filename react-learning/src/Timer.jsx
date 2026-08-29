import { useEffect } from "react";

function Timer() {
  useEffect(()=>{
   const id = setInterval(()=>{
          console.log("Running...");
    },1000)

    return () => {
        clearInterval(id)
    }
  },[])

}

export default Timer;
import { FeaturesGrid } from "./components/FeaturesGrid"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { Sidebar } from "./components/Sidebar"
import { UsdBloom } from "./components/UsdBloom"


const App = () => {
  return (
    <>
      <Header/>
      <Sidebar/>
      <Hero/>
      <UsdBloom/>
      <FeaturesGrid/>
    </>
  )
}

export default App
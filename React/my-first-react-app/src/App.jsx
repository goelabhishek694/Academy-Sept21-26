import './App.css'
import Footer from './components/Footer'
import Greeting from './components/Greeting'
import UserCard from './components/UserCard'

function App() {

  return (
    <>
    <h1 className="greet" style={{backgroundColor:"blue", fontSize: '48px'}}>Hello efdcsx</h1>
    {/* <Greeting name="Rabinson"/>
    <Greeting name="Vikash"/>
    <Greeting name="Avisek"/>
    <Greeting name="Annu"/>
    <Greeting name="Anil"/>
    <Greeting name="Devendra"/> */}
    <UserCard name="Rabinson" role="Backend Developer"/>
    <UserCard name="Vikash" role="Fullstack Developer"/>
    <UserCard name="Reshma" role="Frontend Developer"/>
    <Footer/>
    </>
  )
}

export default App

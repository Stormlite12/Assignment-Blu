import './App.css'
import { Route, Routes } from 'react-router-dom'
import { MoviesProvider } from './context/MoviesContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Action from './components/Action'
import Superhero from "./components/Superhero"
import Footer from './components/Footer'
import AddMovies from './components/AddMovies'
import Menu from "./components/Menu"
import Moviedatabase from "./components/Moviedatabase"
import MovieDetail from "./components/MovieDetail"
import About from "./components/About"
import ContactUs from "./components/ContactUs"

function App() {
  return (
    <MoviesProvider>
      <Navbar/>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero/>
              <Action/>
              <Superhero/>
            </>
          }
        />
        <Route path='/movie-database' element={<Moviedatabase/>}/>
        <Route path='/addMovies' element={<AddMovies/>}/>
        <Route path='/menu' element={<Menu/>}/>
        <Route path='/action/:id' element={<MovieDetail/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<ContactUs/>}/>
      </Routes>
      <Footer/>
    </MoviesProvider>
  )
}

export default App

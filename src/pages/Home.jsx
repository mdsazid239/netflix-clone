import {useEffect,useState} from "react"
import API from "../services/api"

function Home(){

const [movies,setMovies]=useState([])

useEffect(()=>{
fetchMovies()
},[])

const fetchMovies = async()=>{

const res = await API.get("movies/")
setMovies(res.data)

}

return(

<div className="bg-black text-white min-h-screen">

<h1 className="text-4xl p-6">Netflix Clone</h1>

<div className="grid grid-cols-5 gap-4 p-6">

{movies.map((movie)=>(
<div key={movie.id}>

<img src={movie.thumbnail} className="rounded"/>

<h3>{movie.title}</h3>

</div>
))}

</div>

</div>

)

}

export default Home
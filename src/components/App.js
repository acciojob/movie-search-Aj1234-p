import { useState } from "react";
import Movie from './Movie';
import '../styles/App.css';
const KEY = `99eb9fd1`;

function App(){
  const [query,setQuery] = useState("");
  const [movieData,setMovieData] = useState([]);
  async function handleClick(){
    const res = await fetch(`http://www.omdbapi.com/?apikey=${KEY}&s=${encodeURIComponent(query)}`)
    if(!res.ok) throw new Error(`Http status`);
    const data = await res.json();
    if(data===undefined){
       setMovieData(undefined);
    }else{
      setMovieData(data.Search);
    }
  }
  console.log("Movie data ",movieData);
   return(
    <>
       <div className="main">
        <input type="text" value={query} className="input-container" onChange={(e)=>setQuery(e.target.value)}/>
        <button onClick={handleClick}>Search</button>
       </div>
       <div className="movie-content">
        {movieData==undefined && <p className="error">Invalid movie name. Please try again.</p>}
        {movieData!==undefined && movieData.length>0 && 
          movieData.map((movie,idx)=>(
             <Movie key={idx} movie={movie}/>
          ))
        }
       </div>
    </>
   )
}
export default App;
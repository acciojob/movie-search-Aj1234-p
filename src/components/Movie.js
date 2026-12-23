function Movie({movie}){
  return(
    <>
      <p>{movie.Title} ({movie.Year})</p>
      <img src={movie.Poster} alt="poster" style={{height:'300px', width:'150px'}}/>
    </>
  )
}
export default Movie;
async function getMovies(){
    let response = await fetch("http://www.omdbapi.com/?s=christmas&apikey=f8b73cdb")
    let data = await response.json()
    console.log(data)
    draw(data)
}
getMovies()

function draw(data){
    let div = document.querySelector(".container")
    data.Search.forEach((m)=>{
        div.innerHTML += `
        <div class="movie">
        <h2>Title: ${m.Title}</h2>
        <h3>Year: ${m.Year}</h3>
        <img src="${m.Poster}">
        </div>
        `
    })
}
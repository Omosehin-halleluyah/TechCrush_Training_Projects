const id = document.getElementById("id");
const joke = document.getElementById("joke");
const btn = document.getElementById("btn");
const punchline = document.getElementById("punchline");
//calling the API using async/await
async function getJoke() {
    try{
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await response.json();
        //console.log(data);
        id.textContent = `Joke ID: #${data.id}`;
        joke.textContent = `${data.setup}`;
        punchline.textContent = `${data.punchline}`;
    }catch(error){
        joke.textContent = "Something is wrong. Please try again.";
    }
}
getJoke();
//adding event listener to the button
btn.addEventListener("click", getJoke);
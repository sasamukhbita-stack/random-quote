let qoutes = document.getElementById('qoutes')
let author = document.getElementById('author')

console.log(qoutes);
console.log(author);

async function getDataApi() {
    try {
        let result = await fetch('https://dummyjson.com/quotes/random');

        let data = await result.json();

        console.log(data);
        console.log(data.quote);
        console.log(data.author);
        
        qoutes.innerHTML = data.quote;
        author.innerHTML = `- ${data.author}`;
    } catch (error){
        console.log("Error nya " + error);
    }
}
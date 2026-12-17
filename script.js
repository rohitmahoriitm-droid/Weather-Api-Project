// website for API==>  newsdata.io



// Types of JS files :- 
// 1. comman js
// 2. module js

// Export ==> i. named export , ii. default export
// named export  :-  export data
// export default :- export default data

//! NOTE :- in one js file onle one export default.
window.addEventListener("load", () => {
    const keys = Object.keys(localStorage);

    for (let i = 0; i < keys.length; i++) {
        localStorage.removeItem(keys[i])
    }
})


let emptyNewsArray = []

async function getNews(query) {
    try {
        let jsonData = await fetch(`https://newsapi.org/v2/everything?q=${query}&apiKey=${CONFIG.API_KEY}`)

        let data = await jsonData.json()
        emptyNewsArray.splice(0, emptyNewsArray.length)
        // console.log(emptyNewsArray)

        emptyNewsArray.push(...data.articles)
        // console.log(emptyNewsArray)
        showNews(emptyNewsArray, query)

        // localStorage.removeItem("news")
        if (query == "bussiness") {
            localStorage.setItem("businessnews", JSON.stringify(emptyNewsArray))
        } else {
            localStorage.setItem(query, JSON.stringify(emptyNewsArray))
        }
    } catch (error) {
        console.log(error)
    }
}
// 
getNews("business")

let page = document.querySelector("#page")
function showNews(d, q) {
    page.innerHTML = ""
    let newCard = document.createElement("div")
    newCard.setAttribute("class", "h-auto w-full flex flex-wrap gap-10 p-5 justify-center")
    d.forEach((n, i) => {
        newCard.innerHTML += `
        <div class="h-[40vh] w-1/6 rounded-lg relative shadow-xl cursor-pointer hover:scale-[1.01] transition-all duration-150 ease-in-out">
        <a class="w-full" href="./news.html?index=${i}&query=${q}" target="_blank">
                <img src="${n.urlToImage}" class="h-1/2 object-cover rounded-t-lg">
                <p class="px-2 py-4 text-lg font-semibold">${n.title}</p>  
                <h1 class="text-right pr-2 text-lg font-semibold w-2/3 absolute right-0" >${n.author}</h1>
               <p class="absolute bottom-2 px-2 font-medium">${n.publishedAt.split("T")[0]}</p>
               </a>
        </div>
            `
    })
    page.appendChild(newCard)
}

// export default emptyNewsArray;



let input = document.querySelector("input")
// de-bouncing
let timer; //1
input.addEventListener("input", (e) => {
    clearTimeout(timer)
    timer = setTimeout(() => { // ki 9
        console.log(e.target.value)
        getNews(e.target.value)
        input.value = ""
    }, 500)
})


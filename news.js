// import emptyNewsArray from "./script.js";   // when data import with export default type 

// import {emptyNewsArray} from "./script.js";   // when data import with named type  

let params = new URLSearchParams(window.location.search)
let newsIndex = params.get("index")
let q = params.get("query")
console.log(q)
let data = JSON.parse(localStorage.getItem(q))
console.log(data[newsIndex])
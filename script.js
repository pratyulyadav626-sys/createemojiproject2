

let arr = [ "img1.png", "img2.png","img3.png","img4.png","img5.png"]

let main = document.querySelector("main");
let btn = document.querySelector("button");

btn.addEventListener("click",()=>{
    let div = document.createElement("div")
    let n = Math.floor(Math.random()*arr.length)
    let x = Math.floor(Math.random()*95)
    let r = Math.floor(Math.random()*360)
    let y = Math.floor(Math.random()*90)
    let s = Math.floor(Math.random()*2)
    let re = Math.floor(Math.random()*156)+100
     let ge = Math.floor(Math.random()*156)+100
      let be = Math.floor(Math.random()*156)+100
    div.style.height = "60px"
    div.style.width = "60px"
    div.style.backgroundImage = `url(${arr[n]})`
    div.style.backgroundSize = "cover"
    div.style.backgroundPosition = "center"
    div.style.position = "absolute"
    div.style.left = x +"%"
    div.style .top = y +"%"
    div.style.rotate = r +"deg"
    div.style.scale = s
    div.style.backgroundColor = `rgb(${re},${ge},${be})`
     


    main.appendChild(div)

})
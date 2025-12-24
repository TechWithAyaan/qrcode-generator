let btn = document.getElementById("generate-btn")

async function getQr() {
    let myText =document.getElementById("text-input").value
    let im = document.getElementById("img")
    let a = document.getElementById("anch")
    im.src = `https://quickchart.io/qr?text=${myText}`

  
}
btn.addEventListener("click",getQr)



document.querySelector('.burger').addEventListener('click', () => {
    document.querySelector(".burger").style.display = "none"
    document.querySelector(".cross").style.display = "block"
    document.querySelector(".sidebar").style.left = "0"
    document.querySelector(".overlay").style.display = "block"
})

document.querySelector(".cross").addEventListener("click", () => {
    document.querySelector(".burger").style.display = "block"
    document.querySelector(".cross").style.display = "none"
    document.querySelector(".sidebar").style.left = "-100%"
    document.querySelector(".overlay").style.display = "none"
})

document.querySelector(".overlay").addEventListener("click", () => {
    document.querySelector(".burger").style.display = "block"
    document.querySelector(".cross").style.display = "none"
    document.querySelector(".sidebar").style.left = "-100%"
    document.querySelector(".overlay").style.display = "none"
})

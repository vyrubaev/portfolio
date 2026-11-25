const display = document.getElementById("display");
const btns = document.querySelectorAll(".drum-pad");

btns.forEach(btn => {
  btn.addEventListener("click", () => {
    
    const audio = btn.querySelector("audio");
    const src=audio.getAttribute("src");
    if (audio) {
      audio.currentTime = 0;
      audio.play();
      display.textContent = [...src].slice(45,-4).join("");
    } else return;
  })
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toUpperCase();
  const audio = document.getElementById(key);
  if (audio) {
    const pad = audio.parentElement;
    if (pad.classList.contains("drum-pad")) {
      const src=audio.getAttribute("src");
      audio.currentTime = 0;
      audio.play();
      display.textContent = [...src].slice(45,-4).join("");
    } else return;
  }

  
})




/*const src = audioQ.getAttribute("src");
console.log([...src].slice(45,-4).join(""));
const sound = () => {


}*/

const display = document.getElementById("display");
const btns = document.querySelectorAll(".drum-pad");

btns.forEach(btn => {
  btn.addEventListener("click", () => {
    const audio = btn.querySelector("audio");
    if (!audio) return;
    const src = audio.getAttribute("src");
    const name = src.split("/").pop().replace(/\.mp3$/, "");
    audio.currentTime = 0;
    audio.play();
    display.textContent = name;
  })
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toUpperCase();
  const audio = document.getElementById(key);
  if (!audio) return;
  const pad = audio.parentElement;
  if (!pad.classList.contains("drum-pad")) return;
  const src = audio.getAttribute("src");
  const name = src.split("/").pop().replace(/\.mp3$/, "");
  audio.currentTime = 0;
  audio.play();
  display.textContent = name;
})




/*const src = audioQ.getAttribute("src");
console.log([...src].slice(45,-4).join(""));
const sound = () => {


}*/

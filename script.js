const para = document.querySelector("p");

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwyz";
const text = para.innerText;

let isRunning = false;

para.addEventListener("mouseenter", () => {

  if (isRunning) return; // prevent repeat animation
  isRunning = true;

  let iteration = 0;

  const interval = setInterval(() => {

    const str = text.split("").map((char, index) => {

      if (char === "\n") return "\n";

      if (index < iteration) return text[index];

      return characters[Math.floor(Math.random() * characters.length)];

    }).join("");

    para.innerText = str;

    iteration += 0.3;

   if (iteration >= text.length) {
    clearInterval(interval);
    isRunning = false; 
}


  }, 30);

});






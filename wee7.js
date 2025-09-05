// Function with parameters and return value
function calculateArea(width, height) {
    return width * height;
  }
  
  // Demonstrating function scope
  function displayArea() {
    let width = 10;
    let height = 5;
    let area = calculateArea(width, height); // calling function with return
    document.getElementById("output").textContent =
      `Area of box (10x5) = ${area}`;
  }
  
  // Trigger transitions and animations
  const box = document.getElementById("box");
  const animateBtn = document.getElementById("animateBtn");
  const resizeBtn = document.getElementById("resizeBtn");
  
  // Add bounce animation
  animateBtn.addEventListener("click", () => {
    box.classList.add("animate");
    // remove class after animation so it can be triggered again
    setTimeout(() => box.classList.remove("animate"), 3000);
  });
  
  // Resize box (triggers transition)
  resizeBtn.addEventListener("click", () => {
    if (box.style.width === "200px") {
      box.style.width = "100px";
      box.style.height = "100px";
      box.style.backgroundColor = "steelblue";
    } else {
      box.style.width = "200px";
      box.style.height = "200px";
      box.style.backgroundColor = "tomato";
    }
  });
  
  // Run scope + return value demo
  displayArea();
  
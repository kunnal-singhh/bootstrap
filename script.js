
    const colors = ["red", "blue", "green", "yellow", "pink", "purple", "orange", "cyan", "magenta", "lime"];

    const btn = document.querySelector("button");
    const body = document.querySelector("body");



    if (btn && body) {
        btn.addEventListener("click", function() {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
           body.style.setProperty("background-color", randomColor, "important");
            body.style.transition = "background-color 0.5s ease";
        });
    } else {
        console.error("Button or body not found!");
    }


const hamburgerButton = document.getElementById("C-dropdownButton");
const hamburgerMenu = document.getElementById("C-dropdownContent");

if (hamburgerButton && hamburgerMenu) {
  hamburgerButton.addEventListener("click", (event) => {
    event.preventDefault();

    const isOpen = hamburgerMenu.style.display === "block";
    hamburgerMenu.style.display = isOpen ? "none" : "block";
  });

  window.addEventListener("click", (event) => {
    if (
      !event.target.closest("#C-dropdownButton") &&
      !event.target.closest(".C-dropdown-content")
    ) {
      hamburgerMenu.style.display = "none";
    }
  });
}

const whiteboard = document.querySelector(".whiteboard-canvas");

if (whiteboard) {
  const context = whiteboard.getContext("2d");

  if (!context) {
    console.error("Could not initialize the whiteboard drawing canvas.");
  } else {
    let isDrawing = false;

    const resizeWhiteboard = () => {
      const bounds = whiteboard.getBoundingClientRect();
      const pixelRatio = window.devicePixelRatio || 1;
      const previousCanvas = document.createElement("canvas");

      previousCanvas.width = whiteboard.width;
      previousCanvas.height = whiteboard.height;
      if (previousCanvas.width && previousCanvas.height) {
        previousCanvas.getContext("2d")?.drawImage(whiteboard, 0, 0);
      }

      whiteboard.width = Math.round(bounds.width * pixelRatio);
      whiteboard.height = Math.round(bounds.height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.lineCap = "round";
      context.lineJoin = "round";
      context.strokeStyle = "#5D3C14";
      context.lineWidth = 5;

      if (previousCanvas.width && previousCanvas.height) {
        context.drawImage(
          previousCanvas,
          0,
          0,
          previousCanvas.width,
          previousCanvas.height,
          0,
          0,
          bounds.width,
          bounds.height
        );
      }
    };

    const getPoint = (event) => {
      const bounds = whiteboard.getBoundingClientRect();
      return {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top
      };
    };

    whiteboard.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }

      isDrawing = true;
      whiteboard.setPointerCapture(event.pointerId);
      const point = getPoint(event);
      context.beginPath();
      context.moveTo(point.x, point.y);
      context.lineTo(point.x, point.y);
      context.stroke();
    });

    whiteboard.addEventListener("pointermove", (event) => {
      if (!isDrawing) {
        return;
      }

      const point = getPoint(event);
      context.lineTo(point.x, point.y);
      context.stroke();
    });

    const stopDrawing = () => {
      isDrawing = false;
      context.closePath();
    };

    whiteboard.addEventListener("pointerup", stopDrawing);
    whiteboard.addEventListener("pointercancel", stopDrawing);
    window.addEventListener("resize", resizeWhiteboard);
    resizeWhiteboard();
  }
}

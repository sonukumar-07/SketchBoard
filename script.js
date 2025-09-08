const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

let drawing = false;
let erasing=false;
let isPenActive=false;
let iserasing=false;

// Default pen color
let penColor = document.getElementById("colorPicker").value;

// Update pen color when user selects new color
document.getElementById("colorPicker").addEventListener("input", (e) => {
  penColor = e.target.value;
});

// START DRAWING
canvas.addEventListener("mousedown", () => {
  if (isPenActive) {
    drawing = true;
    ctx.beginPath();
  }
});
    //START DRAWING
    document.getElementById("pen").addEventListener("click", () => {
      isPenActive = true;
      erasing = false; 
    })
      canvas.addEventListener("mousedown", () => {
      if (isPenActive) {
        drawing = true;
        ctx.beginPath();
      }
    });
      // Stop drawing
      canvas.addEventListener("mouseup", () => {
        drawing = false;
        ctx.closePath();
      });

       // Draw when mouse moves
      canvas.addEventListener("mousemove", (e) => {
      if (!drawing) return;    // agar drawing = false hai, kuch mat karo
      
        ctx.lineWidth = 9;        // line ki thickness
        ctx.strokeStyle = penColor;  // line ka color red
        
        ctx.lineTo(e.offsetX, e.offsetY); // mouse ki current position tak line kheench do.
        ctx.stroke();                     // us line ko canvas pe paint kar do.
        ctx.beginPath();                  // purani line ko close karo aur ek nayi line shuru karo.
        ctx.moveTo(e.offsetX, e.offsetY); // cursor ko mouse ke current point pe le jao, taki next line wahan se start ho.
      });

    // START Eraser
    document.getElementById('eraser').addEventListener('click',(e)=>{
        iserasing=true;
        drawing = false;
        isPenActive=false;
    })
    canvas.addEventListener('mousedown',(e)=>{
      if(iserasing){
        erasing=true;
        ctx.beginPath();
      }
    })
        // Stop erasing
    canvas.addEventListener("mouseup", () => {
      erasing= false;
      ctx.closePath();
    });
    canvas.addEventListener("mousemove", (e) => {
      if(!erasing) return;
        ctx.lineWidth = 19;
        ctx.strokeStyle = "#f9f9f9";
        ctx.lineTo(e.offsetX, e.offsetY); 
        ctx.stroke();                   
        ctx.beginPath();                  
        ctx.moveTo(e.offsetX, e.offsetY); 
    });
     //CLEAR
    document.getElementById("clear").addEventListener("click", () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height); 
    });

    //DOWNLOAD
    document.getElementById("download").addEventListener("click", () => {
    const link = document.createElement("a");       // <a> banaya

    console.log("click in link");

    link.download = "drawing.png";             // file ka naam
    link.href = canvas.toDataURL("image");      // canvas ko image banaya
    link.click();                              // auto click karke download kar diya
  });    

 // === Undo / Redo Stacks ===
let undoStack = [];
let redoStack = [];

// === Save current canvas state ===
  function saveSnapshot() {
    undoStack.push(canvas.toDataURL()); // current image save
    redoStack = [];                     // new action ke baad redo clear
  }

  // Restore any snapshot 
  function restore(snapshot) {
    if (!snapshot) return;              // agar empty hai, kuch mat karo
    const img = new Image();
    img.src = snapshot;
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height); // canvas clear
      ctx.drawImage(img, 0, 0);                         // snapshot wapas lagao
    };
  }

  // === Mouse Events ===
  canvas.addEventListener('mouseup', () => {  //drawing stop + snapshot save.
    drawing = false;
    saveSnapshot();   // stroke complete → snapshot save
  });

  canvas.addEventListener('mouseout', () => drawing = false);

  // === Undo ===
  document.getElementById('undo').addEventListener('click', () => {
    if (undoStack.length === 0) return;          // nothing to undo
    redoStack.push(canvas.toDataURL());          // current → redo
    restore(undoStack.pop());                    // last undo state restore
  });

  // === Redo ===
  document.getElementById('redo').addEventListener('click', () => {
    if (redoStack.length === 0) return;          // nothing to redo
    undoStack.push(canvas.toDataURL());          // current → undo
    restore(redoStack.pop());                    // redo state restore
  });

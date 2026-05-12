
const apir = "http://localhost:8000/api/estados";

function updateEnergyBar(pct) {
  const fill = document.getElementById("energy-fill");
  if (fill) fill.style.width = `${Math.min(pct, 100)}%`;
}

function sumar() {
  let contadorNum = 0.0;
  let contadorTexto = document.getElementById("contador");
  getValue()
    .then((d) => {
      contadorNum = (parseFloat(d) + .1).toFixed(2);
      contadorTexto.innerText = `${contadorNum}%`;
      updateEnergyBar(contadorNum);
      if (typeof contadorNum == "string") changeValue(contadorNum);
      // Dark → light psychic wash (0=black 100=near-white, stays slightly warm)
      let v = Math.floor((contadorNum / 100) * 220);
      document.body.style.background = `rgb(${v}, ${Math.floor(v * 0.95)}, ${Math.floor(v * 0.85)})`;
      let titulo = document.getElementsByClassName("fondo");
      for (let i of titulo) {
        i.style.background = `rgb(${v}, ${Math.floor(v * 0.95)}, ${Math.floor(v * 0.85)})`;
      }
      if (contadorNum >= 99.99) {
        explosion();
      }
    })
    .catch(() => {
      alert("Something go wrong");
    });
}
async function getValue() {
  try {
    const response = await fetch(`${apir}/1`);
    const data = await response.json();

    return data.Value;
  } catch (err) {
    console.log("Err");
    fetch(apir, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        value: "0.00",
      }),
    }).then((response) => response.json());
    alert("Something go wrong, but we have created the value for you");
  } 
}

async function changeValue(v) {
  const value = v;

  try {
    const response = await fetch(`${apir}/1`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        value: value,
      }),
    });
    const data = await response.json();
  } catch (err) {
    alert("Somthing wrong");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  getValue().then((data) => {
    document.getElementById("contador").textContent = `${data}%`;
    updateEnergyBar(parseFloat(data));
  });
});

function explosion() {
  document.body.classList.add("temblar");
  document.getElementById("contador").innerText = "???%";
  updateEnergyBar(100);

  setTimeout(() => {
    document.body.classList.remove("temblar");
    // White psychic flash
    document.body.style.background = "#fff";
    document.body.style.transition = "background 0.1s";

    setTimeout(() => {
      document.getElementById("contador").innerText = "0%";
      updateEnergyBar(0);
      changeValue(0);
      document.body.style.transition = "background 1s ease";
      document.body.style.background = "#050505";
      let titulo = document.getElementsByClassName("fondo");
      for (let i of titulo) {
        i.style.background = "#050505";
      }
    }, 600);
  }, 1500);
}

const apir = process.env.apir;
function sumar() {
  let contadorNum = 0.0;
  let contadorTexto = document.getElementById("contador");
  getValue()
    .then((d) => {
      contadorNum = (parseFloat(d) + 0.1).toFixed(2);
      contadorTexto.innerText = `${contadorNum}%`;
      if (typeof contadorNum == "string") changeValue(contadorNum);
      let gris = Math.floor((contadorNum / 100) * 255);
      document.body.style.background = `rgb(${gris}, ${gris}, ${gris})`;
      let titulo = document.getElementsByClassName("fondo");
      for (let i of titulo) {
        i.style.background = `rgb(${gris}, ${gris}, ${gris})`;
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
  getValue().then(
    (data) => (document.getElementById("contador").textContent = `${data}%`),
  );
});

function explosion() {
  document.body.classList.add("temblar");
  document.getElementById("contador").innerText = "???%";

  setTimeout(() => {
    document.body.classList.remove("temblar");
    document.body.style.background = "white";
    document.getElementById("contador").innerText = "0%";
    changeValue(0);
    setTimeout(() => {
      document.body.style.background = "#000";
      let titulo = document.getElementsByClassName("fondo");
      for (let i of titulo) {
        i.style.background = "#000";
      }
    }, 1000);
  }, 1500);
}

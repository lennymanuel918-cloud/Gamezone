// efeito typing premium
const words = [
  "Elegância natural",
  "Beleza sofisticada",
  "Cuidado profissional",
  "Transforme seu visual"
];

let i = 0, j = 0;
let current = "";
let deleting = false;

const typing = document.getElementById("typing");

function type() {
  current = words[i];

  typing.textContent = deleting
    ? current.substring(0, j--)
    : current.substring(0, j++);

  if (!deleting && j === current.length) {
    deleting = true;
    setTimeout(type, 1200);
    return;
  }

  if (deleting && j === 0) {
    deleting = false;
    i = (i + 1) % words.length;
  }

  setTimeout(type, deleting ? 50 : 90);
}

type();


// WhatsApp integração
const phone = "848298665";
const msg = encodeURIComponent(
  "Olá, quero agendar um atendimento no Salão da Julia."
);

const link = `https://wa.me/${phone}?text=${msg}`;

document.getElementById("whatsappBtn").onclick = () => {
  window.open(link, "_blank");
};

document.getElementById("agendarBtn").onclick = () => {
  window.open(link, "_blank");
};

// imagens caindo com variação natural
const images = document.querySelectorAll(".floating-images img");

images.forEach((img) => {
  const randomLeft = Math.random() * 100;
  const randomDuration = 8 + Math.random() * 10;
  const randomDelay = Math.random() * 5;

  img.style.left = randomLeft + "vw";
  img.style.animationDuration = randomDuration + "s";
  img.style.animationDelay = randomDelay + "s";
});
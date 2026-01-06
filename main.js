const servidorInput = document.getElementById("servidor");
const usuarioInput = document.getElementById("usuario");
const senhaInput = document.getElementById("senha");
const tsOutput = document.getElementById("ts-link");
const hlsOutput = document.getElementById("hls-link");
const copyButtons = document.querySelectorAll(".copy-btn");
const toast = document.getElementById("toast");

const updateLinks = () => {
  const servidor = (servidorInput.value || "").trim();
  const usuario = encodeURIComponent((usuarioInput.value || "").trim());
  const senha = encodeURIComponent((senhaInput.value || "").trim());

  if (!servidor || !usuario || !senha) {
    tsOutput.value = "";
    hlsOutput.value = "";
    return;
  }

  const base =
    servidor.endsWith("/") ? servidor.slice(0, -1) : servidor;

  tsOutput.value =
    `${base}/get.php?username=${usuario}&password=${senha}&type=m3u_plus&output=mpegts`;

  hlsOutput.value =
    `${base}/get.php?username=${usuario}&password=${senha}&type=m3u_plus&output=hls`;
};

[servidorInput, usuarioInput, senhaInput].forEach((el) => {
  el.addEventListener("input", updateLinks);
});

const showToast = (msg) => {
  toast.textContent = msg;
  toast.classList.add("visible");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toast.classList.remove("visible");
  }, 1400);
};

copyButtons.forEach((btn) => {
  btn.addEventListener("click", async () => {
    const targetId = btn.getAttribute("data-target");
    const input = document.getElementById(targetId);
    if (!input || !input.value) return;

    try {
      await navigator.clipboard.writeText(input.value);
      showToast("Copiado");
    } catch {
      input.select();
      showToast("Selecione e copie manualmente");
    }
  });
});

// inicial
updateLinks();
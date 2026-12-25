const games = [
  {id:"shooting",number:"01",name:"SHOOTING",ja:"シューティング",desc:"狙い、避け、撃ち抜く。",symbol:"✦"},
  {id:"puzzle",number:"02",name:"PUZZLE",ja:"パズル",desc:"考え抜いて、最適解へ。",symbol:"▦"},
  {id:"simulation",number:"03",name:"SIMULATION",ja:"シミュレーション",desc:"選択を重ね、未来をつくる。",symbol:"◈"},
  {id:"rhythm",number:"04",name:"RHYTHM",ja:"リズム",desc:"音を捉え、記録に挑む。",symbol:"♫"}
];
const grid = document.querySelector("#gameGrid");
grid.innerHTML = games.map(g => `
  <article class="game-card">
    <div class="game-art"><span class="game-number">${g.number} / GAME</span><span class="game-symbol">${g.symbol}</span></div>
    <div class="game-info"><h3>${g.name}</h3><p>${g.ja} · ${g.desc}</p><div class="game-status">COMING SOON</div></div>
  </article>`).join("");

const dialog = document.querySelector("#profileDialog");
const nicknameInput = document.querySelector("#nickname");
const profileButton = document.querySelector("#profileButton");
const savedName = localStorage.getItem("gamehub.nickname");
profileButton.textContent = savedName ? savedName : "プレイヤー設定";
nicknameInput.value = savedName || "";
profileButton.addEventListener("click", () => dialog.showModal());
document.querySelector("#saveNickname").addEventListener("click", () => {
  const name = nicknameInput.value.trim().slice(0,16);
  if (!name) { nicknameInput.focus(); return; }
  localStorage.setItem("gamehub.nickname", name);
  profileButton.textContent = name;
  dialog.close();
});

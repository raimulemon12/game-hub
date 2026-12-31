import { supabase, isConfigured } from "./supabase.js";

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
const profileStatus = document.querySelector("#profileStatus");
const saveButton = document.querySelector("#saveNickname");

let currentPlayer = null;

function setStatus(message, isError = false) {
  profileStatus.textContent = message;
  profileStatus.style.color = isError ? "#ff9b9b" : "";
}

function setProfileButton(name) {
  profileButton.textContent = name || "プレイヤー設定";
}

async function loadOrCreatePlayer() {
  if (!isConfigured || !supabase) {
    setStatus("接続設定が未入力です。config.js にProject URLとPublishable keyを設定してください。", true);
    return;
  }

  setStatus("オンライン接続中...");
  try {
    let { data: { session }, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) throw sessionError;

    if (!session) {
      const { data, error } = await supabase.auth.signInAnonymously();
      if (error) throw error;
      session = data.session;
    }

    if (!session?.user) throw new Error("プレイヤーIDを取得できませんでした。");

    const { data: player, error: playerError } = await supabase
      .from("players")
      .select("id, nickname")
      .eq("id", session.user.id)
      .single();

    if (playerError) throw playerError;

    currentPlayer = player;
    nicknameInput.value = player.nickname || "";
    setProfileButton(player.nickname || "プレイヤー設定");
    setStatus("オンラインプレイヤーとして接続しました。");
  } catch (error) {
    console.error("GAME HUB player initialization failed:", error);
    setStatus(`接続に失敗しました: ${error.message}`, true);
  }
}

profileButton.addEventListener("click", () => dialog.showModal());

saveButton.addEventListener("click", async () => {
  const name = nicknameInput.value.trim();
  if (!name) {
    setStatus("ニックネームを入力してください。", true);
    nicknameInput.focus();
    return;
  }
  if ([...name].length > 16) {
    setStatus("ニックネームは16文字以内にしてください。", true);
    nicknameInput.focus();
    return;
  }
  if (!supabase || !currentPlayer) {
    setStatus("オンライン接続が完了していません。ページを再読み込みしてください。", true);
    return;
  }

  saveButton.disabled = true;
  saveButton.textContent = "保存中...";
  try {
    const { data, error } = await supabase
      .from("players")
      .update({ nickname: name })
      .eq("id", currentPlayer.id)
      .select("id, nickname")
      .single();

    if (error) throw error;

    currentPlayer = data;
    setProfileButton(data.nickname);
    setStatus("ニックネームをオンライン保存しました。");
    dialog.close();
  } catch (error) {
    console.error("GAME HUB nickname update failed:", error);
    setStatus(`保存に失敗しました: ${error.message}`, true);
  } finally {
    saveButton.disabled = false;
    saveButton.textContent = "保存する";
  }
});

loadOrCreatePlayer();

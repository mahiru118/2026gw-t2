// 鍵盤の音の情報
const pianoNotes = [
    { name: "ド", midi: 60, type: "white" },
    { name: "ド#", midi: 61, type: "black" },
    { name: "レ", midi: 62, type: "white" },
    { name: "レ#", midi: 63, type: "black" },
    { name: "ミ", midi: 64, type: "white" },
    { name: "ファ", midi: 65, type: "white" },
    { name: "ファ#", midi: 66, type: "black" },
    { name: "ソ", midi: 67, type: "white" },
    { name: "ソ#", midi: 68, type: "black" },
    { name: "ラ", midi: 69, type: "white" },
    { name: "ラ#", midi: 70, type: "black" },
    { name: "シ", midi: 71, type: "white" },
    { name: "ド", midi: 72, type: "white" }
];
// 自分の声の音に対応する鍵盤を赤くする
function updatePianoVoice(midi) {
    document.querySelectorAll(".piano-key").forEach(key => {
        key.classList.remove("voice-active");

        if (Number(key.dataset.midi) === midi) {
            key.classList.add("voice-active");
        }
    });
}

// 正解の音に対応する鍵盤を青くする
function updatePianoTarget(midi) {
    document.querySelectorAll(".piano-key").forEach(key => {
        key.classList.remove("target-active");

        if (Number(key.dataset.midi) === midi) {
            key.classList.add("target-active");
        }
    });
}
// 鍵盤を生成する
function createPianoKeyboard() {
    const keyboard = document.getElementById("piano-keyboard");

    if (!keyboard) return;

    keyboard.innerHTML = "";

    // 白鍵を表示するエリア
    const whiteKeys = document.createElement("div");
    whiteKeys.className = "piano-white-keys";

    // 黒鍵を表示するエリア
    const blackKeys = document.createElement("div");
    blackKeys.className = "piano-black-keys";

    pianoNotes.forEach(note => {
        const key = document.createElement("div");

        key.className = `piano-key ${note.type}`;
        key.dataset.midi = note.midi;
        key.textContent = note.name;
        // 鍵盤をクリックしたときの処理
key.addEventListener("click", () => {
    if (typeof window.handlePianoKeyClick === "function") {
        window.handlePianoKeyClick(note.midi);
    }
});

        if (note.type === "white") {
            whiteKeys.appendChild(key);
        } else {
            blackKeys.appendChild(key);
        }
    });

    keyboard.appendChild(whiteKeys);
    keyboard.appendChild(blackKeys);
}
// 音程が一致したときに鍵盤を緑色にする
function updatePianoMatch(isMatch) {
    document.querySelectorAll(".piano-key").forEach(key => {
        key.classList.remove("match-active");

        if (
            isMatch &&
            key.classList.contains("voice-active") &&
            key.classList.contains("target-active")
        ) {
            key.classList.add("match-active");
        }
    });
}

// 基準音として選択した鍵盤を表示
function updatePianoBase(midi) {
    document.querySelectorAll(".piano-key").forEach(key => {
        key.classList.remove("base-selected");

        if (Number(key.dataset.midi) === midi) {
            key.classList.add("base-selected");
        }
    });
}
    document.querySelectorAll(".piano-key").forEach(key => {
        key.classList.remove("match-active");

        if (isMatch) {
            if (
                key.classList.contains("voice-active") &&
                key.classList.contains("target-active")
            ) {
                key.classList.add("match-active");
            }
        }
    });

// 鍵盤を生成
document.addEventListener("DOMContentLoaded", () => {
    createPianoKeyboard();
});
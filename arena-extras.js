(() => {
    if (document.getElementById("senkuro-player")) return;

    // СПИСОК ТВОЕЙ МУЗЫКИ
    const tracks = [
        {
            title: "Arena Theme 01",
            src: "/assets/music/track-01.mp3"
        },
        {
            title: "Arena Theme 02",
            src: "/assets/music/track-02.mp3"
        },
        {
            title: "Arena Theme 03",
            src: "/assets/music/track-03.mp3"
        }
    ];

    let current = 0;
    const audio = new Audio();
    audio.volume = 0.35;

    const style = document.createElement("style");
    style.textContent = `
        #senkuro-player {
            position: fixed;
            bottom: 15px;
            left: 12px;
            right: 12px;
            z-index: 99999;
            max-width: 430px;
            margin: auto;
            padding: 15px;
            border: 1px solid #c9a45b;
            border-radius: 15px;
            background: #171820;
            color: white;
            font-family: Arial, sans-serif;
            box-shadow: 0 5px 25px #0008;
        }

        #senkuro-player button {
            padding: 10px 13px;
            margin: 4px;
            border: 1px solid #c9a45b;
            border-radius: 9px;
            background: #292a33;
            color: white;
            cursor: pointer;
        }

        #senkuro-player .main-btn {
            background: #c9a45b;
            color: #171820;
            font-weight: bold;
        }

        #senkuro-player input {
            accent-color: #c9a45b;
        }
    `;

    document.head.appendChild(style);

    const player = document.createElement("div");
    player.id = "senkuro-player";

    player.innerHTML = `
        <div style="color:#e0bd75;font-weight:bold">
            ⚔ SENKURO ARENA MUSIC
        </div>

        <div id="music-title" style="margin:12px 0">
            Arena Theme 01
        </div>

        <div style="text-align:center">
            <button id="music-prev">⏮</button>
            <button id="music-play" class="main-btn">
                ▶ Включить
            </button>
            <button id="music-next">⏭</button>
        </div>

        <div style="margin-top:12px;font-size:12px">
            Громкость:
            <input id="music-volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value="0.35">
        </div>

        <div id="music-status"
            style="font-size:11px;color:#aaa;margin-top:8px">
            Музыка выключена
        </div>
    `;

    document.body.appendChild(player);

    const title = document.getElementById("music-title");
    const playButton = document.getElementById("music-play");
    const status = document.getElementById("music-status");

    function loadTrack() {
        audio.src = tracks[current].src;
        title.textContent = tracks[current].title;
    }

    async function playMusic() {
        try {
            await audio.play();
            playButton.textContent = "Ⅱ Пауза";
            status.textContent = "♫ Музыка играет";
        } catch (error) {
            status.textContent =
                "Ошибка загрузки музыки. Проверь MP3 и путь к файлу.";
        }
    }

    function pauseMusic() {
        audio.pause();
        playButton.textContent = "▶ Включить";
        status.textContent = "Музыка выключена";
    }

    playButton.onclick = () => {
        if (audio.paused) {
            playMusic();
        } else {
            pauseMusic();
        }
    };

    document.getElementById("music-next").onclick = () => {
        current = (current + 1) % tracks.length;
        loadTrack();
        playMusic();
    };

    document.getElementById("music-prev").onclick = () => {
        current = (current - 1 + tracks.length) % tracks.length;
        loadTrack();
        playMusic();
    };

    document.getElementById("music-volume").oninput = (e) => {
        audio.volume = Number(e.target.value);
    };

    audio.onended = () => {
        current = (current + 1) % tracks.length;
        loadTrack();
        playMusic();
    };

    audio.onerror = () => {
        status.textContent = "Не удалось загрузить MP3-файл";
        playButton.textContent = "▶ Включить";
    };

    loadTrack();
})();

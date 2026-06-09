// Agrega tus canciones reales en la carpeta de tu proyecto y enlázalas aquí
const tracks = [
    { title: "Eres la mejor Lesliee", artist: "Río Roma - Mi Persona Favorita", src: "musica/mipersona.mp3", img: "img/gatito.jpeg" },
    { title: "Siempre cuenta conmigo", artist: "Río Roma - Cuenta Conmigo", src: "musica/cuenta.mp3", img: "img/ella1.jpeg" },
    { title: "Te quiero Lesliee", artist: "Morat, Mahou - 23", src: "musica/vida.mp3", img: "img/conversando.jpeg" },
    { title: "En las buenas y en las malas", artist: "Marshmello ft. Bastille - Happier ", src: "musica/happier.mp3", img: "img/ropa.jpeg" },
    { title: "Lesliee", artist: "Ember Island - Umbrella", src: "musica/umbrella.mp3", img: "img/dibujo.jpeg" }
];

let currentTrackIndex = 0;
const audio = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');
const trackImage = document.getElementById('trackImage');
const progressBar = document.getElementById('progressBar');
const currentTimeLabel = document.getElementById('currentTime');
const durationTimeLabel = document.getElementById('durationTime');

function loadTrack(index) {
    const track = tracks[index];
    trackTitle.innerText = track.title;
    trackArtist.innerText = track.artist;
    audio.src = track.src;
    if(track.img) trackImage.src = track.img;
    renderList();
}

function togglePlay() {
    if (audio.paused) {
        audio.play().catch(e => console.log("Agrega archivos de audio válidos en la carpeta 'musica/'"));
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        trackImage.classList.remove('paused');
    } else {
        audio.pause();
        playBtn.innerHTML = '<i class="fa-solid fa-play ml-1"></i>';
        trackImage.classList.add('paused');
    }
}

function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    loadTrack(currentTrackIndex);
    audio.play().then(() => {
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        trackImage.classList.remove('paused');
    }).catch(()=>{});
}

function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    loadTrack(currentTrackIndex);
    audio.play().then(() => {
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        trackImage.classList.remove('paused');
    }).catch(()=>{});
}

audio.addEventListener('timeupdate', () => {
    if(audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressBar.value = progress;
        
        let curMins = Math.floor(audio.currentTime / 60);
        let curSecs = Math.floor(audio.currentTime % 60);
        let durMins = Math.floor(audio.duration / 60);
        let durSecs = Math.floor(audio.duration % 60);
        
        if(curSecs < 10) curSecs = '0' + curSecs;
        if(durSecs < 10) durSecs = '0' + durSecs;
        
        currentTimeLabel.innerText = `${curMins}:${curSecs}`;
        durationTimeLabel.innerText = `${durMins}:${durSecs}`;
    }
});

progressBar.addEventListener('input', () => {
    const seekTime = (progressBar.value / 100) * audio.duration;
    audio.currentTime = seekTime;
});

function renderList() {
    const list = document.getElementById('trackList');
    list.innerHTML = '';
    tracks.forEach((t, idx) => {
        const activeClass = idx === currentTrackIndex ? 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400' : 'border-transparent text-slate-300';
        list.innerHTML += `
            <div onclick="currentTrackIndex=${idx}; loadTrack(${idx}); togglePlay();" class="flex justify-between items-center p-3 rounded-xl border ${activeClass} hover:bg-neutral-900 cursor-pointer transition-all">
                <div>
                    <p class="font-semibold text-sm">${idx + 1}. ${t.title}</p>
                    <p class="text-xs opacity-60">${t.artist}</p>
                </div>
                <i class="${idx === currentTrackIndex && !audio.paused ? 'fa-solid fa-volume-high' : 'fa-solid fa-play text-xs opacity-40'}"></i>
            </div>
        `;
    });
}

// Inicializar primera pista
loadTrack(currentTrackIndex);
let now_playing = document.querySelector('.now-playing');
let track_art = document.querySelector('.track-art');
let track_name = document.querySelector('.track-name');
let track_artist = document.querySelector('.track-artist');

let playpause_btn = document.querySelector('.playpause-track');
let next_btn = document.querySelector('.next-track');
let prev_btn = document.querySelector('.prev-track');

let seek_slider = document.querySelector('.seek_slider');
let volume_slider = document.querySelector('.volume_slider');
let curr_time = document.querySelector('.current-time');
let total_duration = document.querySelector('.total-duration');
let wave = document.getElementById('wave');
let randomIcon = document.querySelector('.fa-random');
let curr_track = document.createElement('audio');

let track_index = 0;
let isPlaying = false;
let isRandom = false;
let updateTime;

const music_list = [{
        image: './images/Screenshot 2025-08-20 195413.png',
        name: 'Intentions',
        artist: 'Justin Bieber',
        music: './song/Justin-Bieber-Intentions-(Ft-Quavo)-320.mp3'
    },
    {
        image: './images/mui.avif',
        name: 'Dua Lipa-One Kiss',
        artist: 'Calvin HarrisVEVO',
        music: './song/Calvin-Harris-Dua-Lipa-One-Kiss-320.mp3',
    },
    {
        image: './images/mui.avif',
        name: 'Bang Bang',
        artist: 'Keep EV',
        music: './song/Dua-Lipa-Bang-Bang-320.mp3',
    },
    {
        image: './images/Teddy Afro.png',
        name: 'መማፀኔ',
        artist: 'Teddy Afro',
        music: './song/05_መማፀኔ_Theodros_Kassahun_–_ETHIOPIA.mp3',
    },
    {
        image: './images/photo_2025-08-21_04-43-19.jpg',
        name: 'Hagere Nat Habte',
        artist: 'Neway Debebe',
        music: './song/3. Hagere Nat Habte.mp3',
    },
    {
        image: './images/mui.avif',
        name: 'Camila-Cabello-Don t-Go-Yet',
        artist: 'Camila-Cabello',
        music: './song/Camila-Cabello-Don t-Go-Yet-320.mp3',
    },
    {
        image: './images/mui.avif',
        name: 'Same-Old-Love',
        artist: 'Selena-Gomez',
        music: './song/Selena-Gomez-Same-Old-Love-320.mp3',
    }
];

loadTrack(track_index);

function loadTrack(track_index) {
    clearInterval(updateTime);
    reset();
    curr_track.src = music_list[track_index].music;
    curr_track.load();

    track_art.style.backgroundImage = `url(${music_list[track_index].image})`;
    track_name.textContent = music_list[track_index].name;
    track_artist.textContent = music_list[track_index].artist;
    now_playing.textContent = "Playing music " + (track_index + 1) + " of " + music_list.length;

    updateTime = setInterval(setUpdate, 1000);
    curr_track.addEventListener('ended', nextTrack);
    random_bg_color();
}

function random_bg_color() {
    let hex = '0123456789abcdef';

    function populate(a) {
        for (let i = 0; i < 6; i++) {
            a += hex[Math.floor(Math.random() * 16)];
        }
        return a;
    }
    let color1 = '#' + populate('');
    let color2 = '#' + populate('');
    let gradient = `linear-gradient(to right, ${color1}, ${color2})`;
    document.body.style.background = gradient;
}

function reset() {
    curr_time.textContent = "00:00";
    total_duration.textContent = "00:00";
    seek_slider.value = 0;
}

function randomTrack() {
    isRandom ? pauseRandom() : playRandom();
}

function playRandom() {
    isRandom = true;
    randomIcon.classList.add('randomActive');
}

function pauseRandom() {
    isRandom = false;
    randomIcon.classList.remove('randomActive');
}

function repeatTrack() {
    loadTrack(track_index);
    playTrack();
}

function playpauseTrack() {
    isPlaying ? pauseTrack() : playTrack();
}

function playTrack() {
    curr_track.play();
    isPlaying = true;
    track_art.classList.add('rotate');
    wave.classList.add('loader');
    playpause_btn.innerHTML = '<i class="fa fa-pause-circle fa-5x"></i>';
}

function pauseTrack() {
    curr_track.pause();
    isPlaying = false;
    track_art.classList.remove('rotate');
    wave.classList.remove('loader');
    playpause_btn.innerHTML = '<i class="fa fa-play-circle fa-5x"></i>';
}

function nextTrack() {
    if (isRandom) {
        track_index = Math.floor(Math.random() * music_list.length);
    } else {
        track_index = (track_index + 1) % music_list.length;
    }
    loadTrack(track_index);
    playTrack();
}

function prevTrack() {
    track_index = (track_index - 1 + music_list.length) % music_list.length;
    loadTrack(track_index);
    playTrack();
}

function seekTo() {
    let seekto = curr_track.duration * (seek_slider.value / 100);
    curr_track.currentTime = seekto;
}

function setVolume() {
    curr_track.volume = volume_slider.value / 100;
}

function setUpdate() {
    if (!isNaN(curr_track.duration)) {
        let seekPosition = curr_track.currentTime * (100 / curr_track.duration);
        seek_slider.value = seekPosition;

        let currentMinutes = Math.floor(curr_track.currentTime / 60);
        let currentSeconds = Math.floor(curr_track.currentTime % 60);
        let durationMinutes = Math.floor(curr_track.duration / 60);
        let durationSeconds = Math.floor(curr_track.duration % 60);

        if (currentSeconds < 10) currentSeconds = "0" + currentSeconds;
        if (durationSeconds < 10) durationSeconds = "0" + durationSeconds;
        if (currentMinutes < 10) currentMinutes = "0" + currentMinutes;
        if (durationMinutes < 10) durationMinutes = "0" + durationMinutes;

        curr_time.textContent = currentMinutes + ":" + currentSeconds;
        total_duration.textContent = durationMinutes + ":" + durationSeconds;
    }
}
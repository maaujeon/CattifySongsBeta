const misCanciones = [
    // --- Tus archivos de carpeta ---
    { titulo: "Teka", artista: "DJ Snake", archivo: "DJ Snake - Teka.mp3", color: "#e67e22", portada: "https://via.placeholder.com/300/e67e22/ffffff?text=DJ+Snake" },
    { titulo: "Si Antes Te Hubiera Conocido", artista: "KAROL G", archivo: "KAROL G - Si Antes Te Hubiera Conocido.mp3", color: "#3498db", portada: "https://via.placeholder.com/300/3498db/ffffff?text=KAROL+G" },
    { titulo: "LOS CUADROS", artista: "Peso Pluma", archivo: "Peso Pluma - LOS CUADROS.mp3", color: "#2c3e50", portada: "https://via.placeholder.com/300/2c3e50/ffffff?text=Peso+Pluma" },
    { titulo: "Me Porto Bonito", artista: "Bad Bunny", archivo: "Bad Bunny - Me Porto Bonito.mp3", color: "#f1c40f", portada: "https://via.placeholder.com/300/f1c40f/ffffff?text=Bad+Bunny" },
    { titulo: "What is Love", artista: "TWICE", archivo: "TWICE - What is Love.mp3", color: "#fd79a8", portada: "https://via.placeholder.com/300/fd79a8/ffffff?text=TWICE" },
    { titulo: "Gimme More", artista: "Britney Spears", archivo: "01 Britney Spears - Gimme More.mp3", color: "#6c5ce7", portada: "https://via.placeholder.com/300/6c5ce7/ffffff?text=Britney+Spears" },
    { titulo: "I Wonder", artista: "Kanye West", archivo: "Kanye West - I Wonder.mp3", color: "#a29bfe", portada: "https://via.placeholder.com/300/a29bfe/ffffff?text=Kanye+West" },

    // --- Las originales ---
    { titulo: "Time to Pretend", artista: "MGMT", archivo: "01 MGMT - Time to Pretend.mp3", color: "#1a472a", portada: "https://upload.wikimedia.org/wikipedia/en/1/1b/MGMT_-_Oracular_Spectacular.png" },
    { titulo: "Lady (Hear Me Tonight)", artista: "Modjo", archivo: "03 Modjo - Lady (Hear Me Tonight).mp3", color: "#471a1a", portada: "https://upload.wikimedia.org/wikipedia/en/f/f1/Modjo_-_Lady.jpg" },
    { titulo: "Black Hole Sun", artista: "Soundgarden", archivo: "07 Soundgarden - Black Hole Sun.mp3", color: "#1a2a47", portada: "https://upload.wikimedia.org/wikipedia/en/3/3a/Soundgarden_-_Superunknown.png" }
];

let indice = 0;
let esAleatorio = false;
let favoritos = JSON.parse(localStorage.getItem('misFavs')) || [];

const audio = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('play-pause-btn');
const progress = document.getElementById('progress-bar');
const progressContainer = document.getElementById('progress-container');
const shuffleBtn = document.getElementById('shuffle-btn');
const titleTag = document.getElementById('track-title');
const artistTag = document.getElementById('track-artist');
const coverTag = document.getElementById('cover');
const likeBtn = document.getElementById('like-btn');
const favListUI = document.getElementById('favorites-list');

function cargarCancion(idx) {
    indice = idx;
    const cancion = misCanciones[indice];
    audio.src = encodeURI(cancion.archivo);
    titleTag.innerText = cancion.titulo;
    artistTag.innerText = cancion.artista;
    coverTag.src = cancion.portada;
    
    // Fondo dinámico
    document.body.style.background = `radial-gradient(circle at center, ${cancion.color} 0%, #000000 100%)`;
    
    actualizarInterfazFavoritos();

    // Resaltar canción actual en la lista
    const items = document.querySelectorAll('#playlist li');
    items.forEach((item, i) => {
        if(i === idx) item.classList.add('active-song');
        else item.classList.remove('active-song');
    });
}

function actualizarInterfazFavoritos() {
    const cancionActual = misCanciones[indice].titulo;
    const esFavorita = favoritos.some(f => f.titulo === cancionActual);
    
    likeBtn.innerText = esFavorita ? "❤️" : "♡";
    likeBtn.classList.toggle('liked', esFavorita);

    // Lista visual de favoritos
    favListUI.innerHTML = "";
    favoritos.forEach(fav => {
        const li = document.createElement('li');
        li.innerText = `♥ ${fav.titulo}`;
        favListUI.appendChild(li);
    });
}

// Lógica de dar Like
likeBtn.onclick = () => {
    const cancionActual = misCanciones[indice];
    const indexFav = favoritos.findIndex(f => f.titulo === cancionActual.titulo);
    
    if (indexFav === -1) {
        favoritos.push(cancionActual);
    } else {
        favoritos.splice(indexFav, 1);
    }
    
    localStorage.setItem('misFavs', JSON.stringify(favoritos));
    actualizarInterfazFavoritos();
};

function crearPlaylist() {
    const lista = document.getElementById('playlist');
    lista.innerHTML = ""; 
    misCanciones.forEach((c, i) => {
        const li = document.createElement('li');
        li.innerText = `${i + 1}. ${c.titulo}`;
        li.onclick = () => { cargarCancion(i); audio.play(); playPauseBtn.innerText = "⏸"; };
        lista.appendChild(li);
    });
}

playPauseBtn.onclick = () => {
    if (audio.paused) { 
        audio.play(); 
        playPauseBtn.innerText = "⏸"; 
    } else { 
        audio.pause(); 
        playPauseBtn.innerText = "▶"; 
    }
};

document.getElementById('next-btn').onclick = () => {
    if (esAleatorio) {
        indice = Math.floor(Math.random() * misCanciones.length);
    } else {
        indice = (indice + 1) % misCanciones.length;
    }
    cargarCancion(indice); 
    audio.play(); 
    playPauseBtn.innerText = "⏸";
};

document.getElementById('prev-btn').onclick = () => {
    indice = (indice - 1 + misCanciones.length) % misCanciones.length;
    cargarCancion(indice); 
    audio.play(); 
    playPauseBtn.innerText = "⏸";
};

shuffleBtn.onclick = () => { 
    esAleatorio = !esAleatorio; 
    shuffleBtn.classList.toggle('active'); 
    shuffleBtn.style.color = esAleatorio ? "#1DB954" : "#b3b3b3";
};

// Barra de progreso
audio.ontimeupdate = (e) => {
    const { duration, currentTime } = e.srcElement;
    const porc = (currentTime / duration) * 100;
    progress.style.width = `${porc}%`;
    
    document.getElementById('current-time').innerText = formatTime(currentTime);
    if (duration) document.getElementById('duration').innerText = formatTime(duration);
};

progressContainer.onclick = (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    audio.currentTime = (clickX / width) * audio.duration;
};

function formatTime(s) {
    const m = Math.floor(s / 60);
    const seg = Math.floor(s % 60);
    return `${m}:${seg < 10 ? '0' : ''}${seg}`;
}

// Iniciar app
crearPlaylist();
cargarCancion(0);
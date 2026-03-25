let songs = JSON.parse(localStorage.getItem("songs")) || [];
let editingId = null;

const titleInput = document.getElementById("title");
const artistInput = document.getElementById("artist");
const table = document.getElementById("songTable");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");

// ================== HIỂN THỊ ==================
function renderSongs(list = songs) {
    table.innerHTML = "";

    list.forEach(song => {
        table.innerHTML += `
            <tr>
                <td>${song.id}</td>
                <td>${song.title}</td>
                <td>${song.artist}</td>
                <td>
                    <button onclick="editSong(${song.id})">Sửa</button>
                    <button onclick="deleteSong(${song.id})">Xóa</button>
                </td>
            </tr>
        `;
    });
}

// ================== THÊM / CẬP NHẬT ==================
function handleSubmit() {
    let title = titleInput.value.trim();
    let artist = artistInput.value.trim();

    // VALIDATION
    if (!title || !artist) {
        alert("Không được để trống!");
        return;
    }

    //  THÊM
    if (editingId === null) {
        let newSong = {
            id: songs.length > 0 ? songs[songs.length - 1].id + 1 : 1, 
            title: title,
            artist: artist
        };
        songs.push(newSong);
    } 
    //  SỬA
    else {
        let index = songs.findIndex(s => s.id === editingId);
        songs[index].title = title;
        songs[index].artist = artist;
        editingId = null;
        formTitle.innerText = "🎵 Thêm bài hát";
        submitBtn.innerText = "Thêm";
    }
    saveData();
    clearForm();
    renderSongs();
}

// ================== SỬA ==================
function editSong(id) {
    let song = songs.find(s => s.id === id);

    titleInput.value = song.title;
    artistInput.value = song.artist;

    editingId = id;

    formTitle.innerText = "✏️ Sửa bài hát";
    submitBtn.innerText = "Cập nhật";
}

// ================== XÓA ==================
function deleteSong(id) {
    let confirmDelete = confirm("Bạn có chắc muốn xóa không?");

    if (confirmDelete) {
        songs = songs.filter(s => s.id !== id);
        saveData();
        renderSongs();
    }
}

// ================== TÌM KIẾM ==================
function searchSong() {
    let keyword = document.getElementById("search").value.toLowerCase();

    let result = songs.filter(song =>
        song.title.toLowerCase().includes(keyword)
    );

    renderSongs(result);
}
function saveData() {
    localStorage.setItem("songs", JSON.stringify(songs));
}
function clearForm() {
    titleInput.value = "";
    artistInput.value = "";
}

renderSongs();
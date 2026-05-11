const inputValue = document.getElementById("inputTask");
const inputDate = document.getElementById("inputDate");
const btnTambah = document.getElementById("btnTambahTodo");
const daftarTugas = document.getElementById("listTugas");

window.onload = function() {
    const data = localStorage.getItem("dataTugas");
    if (data) {
        JSON.parse(data).forEach(tugas => {
            tambahElemenTugas(tugas.teks, tugas.tanggal, tugas.selesai);
        });
    }
};
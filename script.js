var waktu = document.getElementById('waktu');
var hari = document.getElementById('hari');
var formatwaktu = document.getElementById('formatwaktu');

var clock = setInterval(function calctime() {
    var tanggalSekarang = new Date();
    var jam = tanggalSekarang.getHours();
    var menit = tanggalSekarang.getMinutes();
    var detik = tanggalSekarang.getSeconds();
    var nilaiformatwaktu = "AM";
    var pekan = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

    hari.textContent = pekan[tanggalSekarang.getDay()];

    nilaiformatwaktu = (jam >= 12) ? "PM" : "AM";
    if (jam == 0) {   
        jam = 12;
    } else if (jam > 12) {
        jam -= 12;
    } 
    jam = (jam < 10) ? "0" + jam : jam;
    menit = (menit < 10) ? "0" + menit : menit;
    detik = (detik < 10) ? "0" + detik : detik;

    waktu.textContent = jam + ":" + menit + ":" + detik;
    formatwaktu.textContent = nilaiformatwaktu;
},1000 );
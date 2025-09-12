//struktur data javascript 
//struktur data adalah cara kita menyimpan dan mengatur data
//contoh : rak buku, lemari, atau daftar antrian 

//struktur data di javascript ada 2 yaitu 
//1. array 
//2. Object 

//array
//array adalah struktur data yang digunakan untuk menyimpan sekumpulan data dalam satu variabel 
//contoh : daftar nama, daftar angka, daftar barang 
//index array dimulai dari 0 

var hewan = ["ayam", "kucing", "kambing"];
let teman = ["zizah", "balqis", "icha","putri"];

//ini adalah cara menambahkan data di sebuah array
teman.push("rahmad")
console.log(teman);

//ini adalah cara menghapus data di sebuah array 
teman.pop("icha");
console.log(teman);

//ini adalah cara menghapus tanpa mengunakan lifo sesuai dengan urutan index dan jumlah data 
teman.splice(1,2);
console.log(teman);

//array filter digunakan untuk memfilter apasaja yang akan ditampilkan dalam sebuah array
let angka = [1, 2, 3, 4, 5, 6, 7, 8, 9,];
genap = angka.filter((item) => {
    return item % 2 === 0;
})
console.log(genap)

ganjil = angka.filter((item) => {
    return item % 2 !== 0;
})
console.log(ganjil)

//metode include dalam javascript 
let buah = ["jambu", "pir", "mangga", "rambutan"]
buah.push("manggis")

//melakukan filter include didalam sebuah array
var jikaada = buah.includes("jambu")

buah.push("manggis")
console.log(jikaada);

//cara memotong isi dalam array
buah.splice(1,2)
console.log(buah);

//cara mengubah isi dalam index
buah[3] = "kelapa";
console.log(buah);

//cara merubah salah satu index yg ada dalam array 
let komputer = ["mouse", "keyboard", "speaker", "monitor"];

//merubahindex ke 1 dalam array
komputer[1] ="CPU"
console.log(komputer);


//tugas
//1. buatlah sebuah array yg menampilkan nama nama yang ada di lab komputer minimal 5
let labKomputer = ["monitor", "mouse", "keyboard", "proyektor", "speaker", "lampu"];
console.log("labKomputer");

//2. tampilkan index pertama dan terakhir 
console.log("Index pertama:", labKomputer[0]);
console.log("Index terakhir:", labKomputer[labKomputer.length - 1]);

//3. hapus dua buah nilai yang ada di tengah array
labKomputer.splice(2,2); //menghapus 2 item mulai dari index ke-2
console.log("labKomputer:", labKomputer);

//4. rubah nama array ke 3 menjadi kucing 
labKomputer[2] = "kucing";
console.log("setelah diubah jadi kucing:",labKomputer);

//5. tambahkan 4 data baru diarray tersebut 
labKomputer.push("speaker", "proyektor", "AC", "proyektor");
console.log("Data lab komputer sekarang:", labKomputer);
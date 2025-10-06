// =======================================
// Variabel
// =============================================
let name = "Reva"; // string
let age = 19; // number (integer)
let height = 170.5; // decimal (float)
let sudahMenikah = null; // null
let address = undefined; // undefined

// object
let siswa = {
  nama: "Reva",
  umur: 19,
  alamat: "jagakarsa"
};
let myhoby = ["Game", "mancing"]; // array

// console.log(name);
// console.log(age);
// console.log(height);
// console.log(sudahMenikah);
// console.log(address);
// console.log(address);
// console.log(myhoby);

// ========================================================================
// Aritmatika
// ============================----=========================
let a = 10;
let b = 3;
// Tambah
// console.log(a + b); // 13
// Kurang
// console.log(a - b); // 7
// Kali
// console.log(a * b); // 30
// Bagi
// console.log( a / b); // 3.333...
// Modulus
// console.log( a % b); // 1

// ===============================================================
// Perbandingan
// =====================================================================
//Perbandingan (==) 
// console.log(a == b); // false
// // Perbandingan (===) 
// console.log(a === b); // false
// // Perbandingan (!=) 
// console.log(a != b); // true
// // Perbandingan (!==) 
// console.log(a !== b); // true
// // Perbandingan (>) 
// console.log(a > b); // true
// // Perbandingan (>=) 
// console.log(a >= 10); // true
// // Perbandingan (<) 
// console.log(a < b); // false
// // Perbandingan (<=) 
// console.log(a <= 10); // true

// ================================================================
// Logic IF (AND, OR, NOT)
// =====================================================================
// if (age >= 18 && myhoby.includes("Game")) {
//   console.log("bagol sudah dewasa dan suka main game (AND)");
// }

// if (age < 18 || myhoby.includes("Sepakbola")) {
//   console.log("udin masih bocil atau suka sepakbola (OR)");
// }

// if (!(age < 18)) {
//   console.log("malih bukan anak kecil lagi (NOT)");
// }

// =========================================================
// Penugasan
// ============================================================
let x = 10;
let y = 2
// console.log(x += y);
// console.log(x -= y);
// console.log(x *= y);
// console.log(x /= y);

// ===================================================================================
// Function
// ===================================================================================

// // static
// function myname(nama){
//     return "aku" + nama;
// }
// console.log(myname("ambon"));

// dinamis
let namaSiswa = "denis"
let keterangan = "tidak hadir"

function absensi(namaSiswa, keterangan) {
    return `${namaSiswa}, ${keterangan}`;

}
// console.log(absensi(namaSiswa, keterangan));

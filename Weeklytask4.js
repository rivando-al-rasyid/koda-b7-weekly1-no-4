// Join
let arr1 = ["Hello", "World"];
console.log(arr1.join(" "));//input adalah " " / dan / Output: "Hello World"
console.log(arr1.join("-")); //input adalah "-"// Output: "Hello-World"
console.log(arr1.join("")); //input adalah ""// Output: "HelloWorld"

// Join Berguna untuk menggabungkan elemen-elemen dalam array menjadi sebuah string dengan pemisah tertentu(separator).
// Jika separator tidak diberikan, maka elemen-elemen akan digabungkan tanpa pemisah.


// Split
let str1 = "Hello World";
console.log(str1.split(" "));//input adalah " " / dan / Output: ["Hello", "World"]
console.log(str1.split("o")); //input adalah "o"// Output: ["Hell", " W", "rld"]
console.log(str1.split("")); //input adalah ""// Output: ["H", "e", "l", "l", "o", " ", "W", "o", "r", "l", "d"]

// Split digunakan untuk memecah sebuah string menjadi array berdasarkan pemisah tertentu(separator).
// Jika separator tidak diberikan, maka seluruh string akan dianggap sebagai satu elemen dalam array.

// Reverse
let arr2 = ["Hello", "World"];
console.log(arr2.reverse());// Output: ["World", "Hello"]

// Reverse digunakan untuk membalik urutan elemen dalam array. Setelah menggunakan reverse, elemen pertama akan menjadi terakhir, dan elemen terakhir akan menjadi pertama. Reverse mengubah array asli, sehingga hasilnya akan mempengaruhi array yang digunakan.

// slice
let arr3 = ["Hello", "World", "JavaScript", "Programming", "Language"];
let slicedArr = arr3.slice(1, 3);//input adalah 1, 3 (range indeks mau diambil)
console.log(slicedArr); // Output: ["World", "JavaScript"]

// Slice digunakan untuk mengambil sebagian elemen dari array dan mengembalikannya sebagai array baru. Parameter pertama adalah indeks awal (inclusive), dan parameter kedua adalah indeks akhir (exclusive). Jika parameter kedua tidak diberikan, maka slice akan mengambil semua elemen dari indeks awal hingga akhir array. Slice tidak mengubah array asli, sehingga hasilnya akan menjadi array baru yang berisi elemen-elemen yang dipilih.

//replace
let str = "hello world";
let newStr = str.replace("world", "JavaScript");  // input : Javascript world  output  :
console.log(str)

// replace digunakan untuk mengubah value(kata/kalimat) yang di cari menjadi kata/kalimat baru. parameter pertama adalah kata/kalimat yang dicari dan paramater kedua adalah kata/kalimat baru yang mengantikan yang lama
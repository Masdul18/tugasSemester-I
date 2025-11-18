var inputGram = document.getElementById("emas-gram")
var tombol = document.getElementById("hitung")
var hasil = document.getElementById("hasil")
var historyList = document.getElementById("history")

// 2
var hargaEmasRupiah = 1100000;

// 3 nampilin
function muatHistory () {
    var data = localStorage.getItem("zakatHistory");
    historyList.innerHTML = "";
    // innerHTML --> buat element di html dari javaScript
    if (data) {
        var list = JSON.parse(data);
        // parse --> buat dari teks menjadi object

        // loop
        for (var i = list.length - 1; i >= 0; i--) {
            // pake " - " (minus) karena mau nambah ke atas (nggak terlalu ngaruh)
            // " - " ngitung ke belakang --> 99, 98 ,97 dan seterusnya 
            var item = list[i];
            var ment = document.createElement("li");
            ment.textContent = item;
            historyList.appendChild(ment)
            // appendChild --> nambahin list 
        }
        // pake loop karena bentuk datanya array
    }
}

// 4 nyimpen
function simpanHistory (text) {
    var data = localStorage.getItem("zakatHistory")
    var list = data ? JSON.parse(data) : [];
    
    
    list.push(text);
    if (list.length > 10) list = list.slice(-10); // batasi max 10 history
    
    localStorage.setItem("zakatHistory", JSON.stringify(list));
   
    muatHistory();
}
 // 5 ngitung ato nambah sih ?
tombol.addEventListener("click", function () {
    var emas = parseFloat(inputGram.value)
    var nisab = 85;

    if ( isNaN(emas) || emas <= 0) {
        // isNaN --> is not a number (ini bukan number)
        hasil.textContent = "🖕(◔◡◔)🖕"
        return
    }

    if ( emas < nisab) {
        hasil.textContent = "belum wajib zakat karena kurang dari nisab"
        simpanHistory("jumlah emas : " + emas + " gram -> belum wajib zakat");
    } else {
        var hitungZakat = emas * 0.025;
        var rupiah = hitungZakat * hargaEmasRupiah;
        var teks = 
            "harus wajib zakat: " +
            hitungZakat +
            " gram emas = Rp" +
            rupiah.toLocaleString("id-ID")
        hasil.textContent = teks
        simpanHistory(
            "jumlah emas: " +
            emas +
            " gram, zakat: " +
            hitungZakat + 
            " gram = Rp" +
            rupiah.toLocaleString("id-ID")
        );
    }
    inputGram.value = ""
}
);

muatHistory()















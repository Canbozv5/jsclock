const Name = window.prompt("Lütfen Adınızı ve Soyadınızı Giriniz!"); // ekrana önce bir prompt veriyoruz, alert değil prompt içeriği doldurlabilir input gibi
let showName = document.getElementById("namesurname"); // HTML dosyamızdaki id ile gelecek ismin nereye olduğunu işaretliyoruz
if (showName) {
  // eğer showname yeri kayarsa burası hata verecek ve nerede problem olduğunu anlarız.
  showName.textContent = Name; // var ile verdiğimiz name değişkeni doldurulduğunda showName ile eşleştirdiğimiz yere text olarak gelecek
}
const myClockDiv = document.getElementById("myClock"); // Zaman için önce gösterilecek yeri işaretlendi

function updateClockAndDate() {
  const myTime = new Date(); // gaming pc'mizin ;) o anlık tarih ve saati aldık (değişkenlere istediğim ismi verebilirim sabit değil)

  const myTimeType = {
    // Burada saat dilimi dakika ve saniye nin kaç digit ile yazılacağını ayarladık 14:08:34 gibi (örnekte istediği bu bir formatlama kuralıdır 2-digit olmalı)
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };
  const showTime = myTime.toLocaleTimeString("tr-TR", myTimeType); // (showTime değil cartCurt'da olur değişkenlere istediğim ismi verebilirim sabit değil )
  const showDayOptions = { weekday: "long" };
  const showDay = myTime.toLocaleDateString("tr-TR", showDayOptions);

  myClockDiv.innerHTML = `${showTime}  ${showDay}  `;
}

updateClockAndDate(); // Bu bir fonksiyondur dikkat et

setInterval(updateClockAndDate, 1000); // 1000 milisaniyede +1 saniye atması için ayarlanmıştır setTimeout ile farkı döngü yaratması

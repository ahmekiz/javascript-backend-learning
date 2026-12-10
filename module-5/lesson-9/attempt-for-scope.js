let balance = 100

function addByValue(a) {
 let x = a;
 a = a + 10
 x = x + a
 return x
}
console.log(
  addByValue(balance),
  balance
 );

 //Burda balance let ile tanımlanmasına rağmen değişmedi çünkü fonksiyon içerisinde yerel binding ile yeni bir binding oluştu!! KRİTİK
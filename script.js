let arr = ["olma", "bali", "anor", "shaftoli", "tarvuz"];
alert("Boshlanishida arrning uzunligi: " + arr.length);

let javob = confirm("Siz ohirgi elementni o'chirmoqchimisiz?");
if (javob) {
  arr.pop();
  alert(`Ohirdan keyingi arrning uzunligi: ${arr.length}`);
} else {
  alert(`Arrning uzunligi: ${arr.length}`);
}

console.log(arr);

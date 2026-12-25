// ვითვლით მიტანის საფასურს და შეკვეთის ფასს
// Rules -  50 ლარზე მეტის შეკვეთებს ან წევრებს აქვთ უფასო მიტანა.
// პირველ 3კმ-მდე მიტანა ღირს 3 ლარი, ყოველი კმ-ზე +1 ლარი მიტანის საფასური

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// Calculation
const baseFee = 3;
const farFee = baseFee + (distanceKm - 3) * 1;

//decision
let deliveryFee;
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else if (distanceKm > 3) {
  deliveryFee = farFee;
} else {
  deliveryFee = baseFee;
}

// result
const finalTotal = orderTotal + deliveryFee;
console.log(`შეკვეთა: ${orderTotal} ₾, მანძილი: ${distanceKm} კმ, წევრი: ${isMember}`);
console.log(`მიტანა: ${deliveryFee} ₾, სულ: ${finalTotal} ₾`);

// delivery.js - ითვლის მიტანის საფასურს და შეკვეთის საბოლოო ჯამს
// Rules: უფასოა წევრებისთვის ან 50 ლარიდან; 
// სხვა შემთხვევაში 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const perKmFee = 0.5;
let deliveryFee = baseFee + distanceKm * perKmFee;

// decision
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  console.log("უფასო მიტანა არ გეკუთვნის.");
}
const finalTotal = orderTotal + deliveryFee;

// result
console.log(`შეკვეთა ${orderTotal} ლარია, მანძილი ${distanceKm} 
    კმ, მიტანა ${deliveryFee} ლარი, სულ გადასახდელია ${finalTotal} ლარი.`);
    
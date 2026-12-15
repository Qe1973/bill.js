// megobrebi restoranshi
const billText ="87";
const friends =4;
const wallet =25;
const billAmount = Number(billText);
console.log(billAmount);
const remainder = billAmount % friends;
console.log(remainder);
const sharePerFriend =(billAmount-remainder)/friends;
console.log (sharePerFriend);
// შემოწმება
const isEven =friends % 2 === 0;
console.log("მეგობრების რაოდენობა ლუწია",isEven);
// შემოწმება
const hasMoney =wallet>sharePerFriend||wallet===sharePerFriend;
const canPay = hasMoney && billAmount > 0;
console.log("საკმარისი თანხაა და ანგარიში მეტია ნულზე",canPay);
console.log( Number("ten"));









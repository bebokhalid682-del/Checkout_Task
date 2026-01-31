let price = +prompt("Enter Unit Price ");
let qty = +prompt("Enter Qty of Prodacts");
let coupnValue = +prompt("Enter Coupon Value");
let subTotal = price * qty ;
document.writeln(" " + price +" X " + qty);
let shipping = 60 ;
if(subTotal >= 1000){
    document.writeln("  Free Shipping ");
}else{
    document.writeln("  Shipping value = " + shipping);
    subTotal += shipping ;
}
if(coupnValue > 0){
    document.writeln("  Coupon " + coupnValue + "%");
    let discount = subTotal * coupnValue / 100 ;
    subTotal -= discount ;
    document.writeln(subTotal);
}else{
    document.writeln("Unvalde Coupon Value ");
}
let vat = subTotal * 14/100 ;
subTotal += vat ;
document.writeln("VAT = " + vat);
document.writeln("Total = " + subTotal);



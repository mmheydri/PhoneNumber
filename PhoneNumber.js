
function maskphone(phone){
    const digits = phone.replace(/\D/g,"");
    if(digits.length < 7)return phone;
    const start = digits.slice(0,3);
    const end=digits.slice(-4);
    const masked = start+ "****" + end

    return digits.startsWith("98") || digits.startsWith("0098") ? "+98" + masked.slice(2) : masked ;
}
console.log(maskphone("09125035449")) //091****5449
console.log(maskphone("00989125035449")) //+989****5449
console.log(maskphone("989125035449")) // +989****5449



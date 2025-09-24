function whatCentury(year)
{

let stole = Math.ceil(year / 100);
if(stole >= 11 && stole <= 13)
{
     return stole + "th";
}
else{
    let si = stole % 10;
    switch (si){
        case 1: return stole + "st";
        case 2: return stole + "nd";
        case 3: return stole + "rd";
        default: return stole + "th";
}
}
}
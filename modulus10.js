export function fikKort71 ( number ) {
  let temp = number.toString();
  let temp2 = "00000000000000" + temp
  let temp3 = temp2.substring( temp2.length - 14 )
  let digits = temp3.split( '' );
  let summa = 0;


  for ( let jx = 13; jx > -1; jx-- ) {
    let y = parseInt( digits[ jx ] );
    let factor = (  jx  % 2 ) + 1;
    y = y * factor;
    ( ( y - 9 ) > 0 ) ?       summa = summa + ( ( y - 10 ) + 1 ) :      summa = summa + y;
  }

  let check = 10 - ( summa % 10 );
  return digits.join('') + check;
}

'use strict';
import fs from "node:fs/promises";
import { Storage } from "@google-cloud/storage";
import { stdout } from "node:process";
import { fikKort71 } from "./modulus10.js";
const storage = new Storage();

let C;
let O;
let T;
let orderline = []
let customerline = []
let summa = 0;
let sum = 0;


async function getBucketFiles () {
  C = ( await storage.bucket( 'triticumarchives' ).file( 'TSV/CUSTOMERS.tsv' ).download() ).toString( 'utf8' )
  O = ( await storage.bucket( 'triticumarchives' ).file( 'TSV/ORDERS.tsv' ).download() ).toString( 'utf8' )
  T = ( await storage.bucket( 'triticumarchives' ).file( 'HTML/taInvoiceNames.html' ).download() ).toString( 'utf8' )
}
function customerData ( id ) {
  for ( let ix = 0; ix < 9; ix++ ) {
    if ( cArrArr[ ix ][ 0 ] === id ) return cArrArr[ 0 ]
  }
}
async function taObjectSave ( nameOfFile, content ) {

  const storage = new Storage();
  const bucket_ta = storage.bucket( 'triticum' );

  await bucket_ta.file( nameOfFile ).save( content );

  console.log( `${nameOfFile} size: ${content.length} uploaded ...` )

}
await getBucketFiles()

let cArr = C.split( '\r\n' );
let cArrArr = []
while ( cArr.length > 0 ) {
  cArrArr.push( cArr.shift().split( '\t' ) )
}
let oArr = O.split( '\r\n' );
let oArrArr = []
while ( oArr.length > 0 ) {
  oArrArr.push( oArr.shift().split( '\t' ) )
}
let html = T.split( '$' );

let customerHead = cArrArr.shift();
let orderHead = oArrArr.shift();
customerline = cArrArr[ 0 ];
orderline = oArrArr.shift();
html[11] = '';
html[13] = '';
html[15] = '';
while ( oArrArr.length > 0 ) {

  if ( customerline[ 0 ] !== orderline[ 0 ] ) customerline = customerData( orderline[ 0 ] )


  html[ 11 ] = html[ 11 ] + '</br>' + orderline[ 2 ]
  html[ 13 ] = html[ 13 ] + '</br>' + orderline[ 3 ]
  html[ 15 ] = html[ 15 ] + '</br>' + parseFloat (orderline[ 4 ]).toFixed(2)
  sum = parseInt( orderline[ 3 ] ) * parseFloat( orderline[ 4 ] )

  summa = summa + sum 

  html[ 17 ] = html[ 17 ] + '</br>' + sum.toFixed( 2 )


  if ( orderline[ 0 ] !== oArrArr[ 0 ][ 0 ] || oArrArr.length === 0) {
    
    html[ 1 ] = customerline[ 1 ];
    const adr = customerline[3].split(',').join('</br>')
    html[ 3 ] = adr;
    html[ 5 ] = new Date().getTime();
    html[ 7 ] = new Date().toDateString();
    html[ 9 ] = customerline[ 2 ]

    html[ 19 ] = summa.toFixed( 2 )
    html[ 21 ] = ( summa * 0.25 ).toFixed( 2 )
    html[ 23 ] = ( summa * 1.25 ).toFixed( 2 );
    summa = 0
    html[ 25 ] = fikKort71( html[ 5 ] )
    let all = html.join( '' );
    //console.log( all )
    await taObjectSave( 'access/invoice_' + html[ 5 ] + '.html', all  )
  }

  orderline = oArrArr.shift();


}

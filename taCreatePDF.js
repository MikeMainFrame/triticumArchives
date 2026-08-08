
import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'node:fs/promises';
import stream from 'stream';
import { Storage } from "@google-cloud/storage";

const browser = await puppeteer.launch();
const page = await browser.newPage();

await page.goto( 'https://storage.googleapis.com/triticumarchives/invoice_1783063565307.html', {
  waitUntil: 'networkidle2',
} );

const bufdata = await page.pdf( { format: 'A4' } )

const storage = new Storage();
const bucket = storage.bucket( 'triticum' );
const file = bucket.file( 'july31.pdf' )
await file.save( Buffer.from( bufdata ), { metadata: { contentType: 'application/pdf' } } )




browser.close();

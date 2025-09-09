import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/stride_and_style';
  await mongoose.connect(mongoUri);

  const frontendProductsPath = path.resolve(__dirname, '../../stride-and-style-shop/src/data/products.ts');
  const tsContent = fs.readFileSync(frontendProductsPath, 'utf-8');
  const jsonLike = tsContent
    .split('export const products: Product[] =')[1]
    .split('];')[0] + ']';
  const sanitized = jsonLike
    .replace(/(\w+):/g, '"$1":')
    .replace(/\/(\*[^*]*\*+([^/*][^*]*\*+)*\/)?/g, '')
    .replace(/\,(\s*\])/g, '$1');
  const products = JSON.parse(sanitized);

  await Product.deleteMany({});
  const docs = await Product.insertMany(products.map(p => ({ ...p, _id: undefined })));
  console.log(`Seeded ${docs.length} products`);
  await mongoose.disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});



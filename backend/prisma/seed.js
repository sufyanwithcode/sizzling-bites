import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { CATS, MENU } from './menu-data.mjs';

const prisma = new PrismaClient();
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

async function main() {
  console.log('Seeding categories...');
  const catIdBySlug = {};
  for (let i = 0; i < CATS.length; i++) {
    const c = CATS[i];
    const cat = await prisma.category.upsert({
      where: { slug: c.id },
      update: { name: c.label, icon: c.icon, imageUrl: c.img || null, sortOrder: i },
      create: { slug: c.id, name: c.label, icon: c.icon, imageUrl: c.img || null, sortOrder: i },
    });
    catIdBySlug[c.id] = cat.id;
  }

  console.log('Seeding menu items...');
  for (const m of MENU) {
    const slug = slugify(m.n);
    const payload = {
      name: m.n, description: m.d, price: m.p,
      isVeg: !!m.veg, isSpicy: !!m.spicy, icon: m.icon || null,
      imageUrl: m.img || null,
      categoryId: catIdBySlug[m.cat],
    };
    await prisma.menuItem.upsert({
      where: { slug },
      update: payload,
      create: { slug, ...payload },
    });
  }

  console.log('Seeding reviews...');
  await prisma.review.deleteMany({});
  await prisma.review.createMany({
    data: [
      { name: 'Ayesha K.', rating: 5, comment: 'The Malai Boti Pizza is unreal. Delivery was hot and on time.' },
      { name: 'Bilal R.', rating: 5, comment: 'Best broast in North Nazimabad, hands down.' },
      { name: 'Sana M.', rating: 4, comment: 'Loved the Family Feast — great value for a weekend dinner.' },
      { name: 'Usman T.', rating: 5, comment: 'Zinger wrap + cold coffee = my daily order now.' },
    ],
  });

  console.log('Seeding coupons...');
  for (const c of [
    { code: 'WELCOME10', type: 'PERCENT', value: 10 },
    { code: 'FAMILY200', type: 'FLAT', value: 200 },
  ]) {
    await prisma.coupon.upsert({ where: { code: c.code }, update: c, create: c });
  }

  console.log('Seeding inventory...');
  for (const it of [
    { name: 'Chicken (kg)', unit: 'kg', quantity: 120, reorderLevel: 30 },
    { name: 'Burger buns', unit: 'pcs', quantity: 400, reorderLevel: 100 },
    { name: 'Mozzarella (kg)', unit: 'kg', quantity: 45, reorderLevel: 15 },
    { name: 'Cooking oil (L)', unit: 'L', quantity: 80, reorderLevel: 25 },
    { name: 'Soft drink cans', unit: 'pcs', quantity: 600, reorderLevel: 150 },
  ]) {
    await prisma.inventoryItem.upsert({ where: { name: it.name }, update: it, create: it });
  }

  console.log('Seeding admin user...');
  await prisma.user.upsert({
    where: { email: 'admin@sizzlingbites.pk' },
    update: {},
    create: {
      name: 'Admin', email: 'admin@sizzlingbites.pk',
      passwordHash: await bcrypt.hash('admin123', 10), role: 'ADMIN',
    },
  });

  console.log('Seed complete.');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });

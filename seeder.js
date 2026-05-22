import dotenv from 'dotenv';
dotenv.config();
import connectDB from './config/db.js';
import User from './models/User.js';
import Medicine from './models/Medicine.js';
import Supplier from './models/Supplier.js';
import bcrypt from 'bcryptjs';

const seed = async () => {
  await connectDB();
  await User.deleteMany();
  await Medicine.deleteMany();
  await Supplier.deleteMany();

  const adminPassword = await bcrypt.hash('Admin123!', 10);
  await User.create({ name: 'Admin', email: 'admin@pharma.com', password: adminPassword, role: 'admin' });
  await User.create({ name: 'Pharmacist', email: 'pharma@pharma.com', password: await bcrypt.hash('Pharma123!', 10), role: 'pharmacist' });

  const suppliers = await Supplier.create([
    { name: 'Medline Suppliers', email: 'sales@medline.com', phone: '+1234567890', address: '10 Health Ave' },
    { name: 'Wellness Pharma', email: 'contact@wellness.com', phone: '+1987654321', address: '22 Pharmacy Road' },
  ]);

  await Medicine.create([
    {
      name: 'Paracetamol', brand: 'PharmaOne', category: 'Pain Relief', batchNumber: 'BATCH-001', quantity: 150,
      unitPrice: 2.5, supplier: suppliers[0].name, storageLocation: 'Aisle 1', expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), salesHistory: [{ quantity: 20 }, { quantity: 15 }],
    },
    {
      name: 'Amoxicillin', brand: 'CureFast', category: 'Antibiotics', batchNumber: 'BATCH-101', quantity: 45,
      unitPrice: 10.0, supplier: suppliers[1].name, storageLocation: 'Aisle 2', expiryDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000), salesHistory: [{ quantity: 10 }, { quantity: 8 }],
    },
    {
      name: 'Vitamin D', brand: 'SunHealth', category: 'Supplements', batchNumber: 'BATCH-502', quantity: 80,
      unitPrice: 5.0, supplier: suppliers[0].name, storageLocation: 'Aisle 3', expiryDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000), salesHistory: [{ quantity: 12 }, { quantity: 9 }],
    },
  ]);

  console.log('Seed data created successfully');
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});

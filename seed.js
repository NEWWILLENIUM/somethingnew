const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  // Clear existing
  await prisma.deal.deleteMany();
  await prisma.property.deleteMany();
  await prisma.agent.deleteMany();

  const alice = await prisma.agent.create({ data: { name: 'Alice Johnson', split: 0.7 }});
  const marcus = await prisma.agent.create({ data: { name: 'Marcus Lee', split: 0.6 }});

  const p1 = await prisma.property.create({
    data: {
      address: '123 Main St',
      mlsId: 'MLS1001',
      listingPrice: 420000,
      salePrice: 400000,
      status: 'Sold',
      closeDate: new Date('2025-09-15'),
      agentId: alice.id
    }
  });

  const p2 = await prisma.property.create({
    data: {
      address: '456 Pine Ave',
      mlsId: 'MLS1002',
      listingPrice: 330000,
      salePrice: 320000,
      status: 'Sold',
      closeDate: new Date('2025-10-01'),
      agentId: marcus.id
    }
  });

  const p3 = await prisma.property.create({
    data: {
      address: '789 Oak Dr',
      mlsId: 'MLS1003',
      listingPrice: 510000,
      status: 'Active',
      agentId: alice.id
    }
  });

  await prisma.deal.create({
    data: {
      propertyId: p1.id,
      agentId: alice.id,
      salePrice: p1.salePrice,
      companyRate: 0.03,
      agentSplit: alice.split
    }
  });

  await prisma.deal.create({
    data: {
      propertyId: p2.id,
      agentId: marcus.id,
      salePrice: p2.salePrice,
      companyRate: 0.03,
      agentSplit: marcus.split
    }
  });

  console.log('Seeding complete.');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });

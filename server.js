const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Simple endpoints
app.get('/api/agents', async (req, res) => {
  const agents = await prisma.agent.findMany({
    include: {
      deals: {
        include: { property: true }
      }
    }
  });

  const result = agents.map(agent => {
    const soldDeals = agent.deals.filter(d => d.property && d.property.status === 'Sold');
    const totalCommission = soldDeals.reduce((sum, d) => sum + (d.salePrice * d.companyRate * d.agentSplit), 0);
    return {
      id: agent.id,
      name: agent.name,
      split: agent.split,
      totalCommission
    };
  });

  res.json(result);
});

app.get('/api/properties', async (req, res) => {
  const props = await prisma.property.findMany({
    include: { agent: true }
  });
  res.json(props);
});

app.get('/api/deals', async (req, res) => {
  const deals = await prisma.deal.findMany({
    include: { agent: true, property: true }
  });
  res.json(deals);
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on port ${PORT}`);
});

import { PrismaClient, Role, ApplicationType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.message.deleteMany();
  await prisma.messageThread.deleteMany();
  await prisma.application.deleteMany();
  await prisma.savedSearch.deleteMany();
  await prisma.eventReport.deleteMany();
  await prisma.event.deleteMany();
  await prisma.vendorProfile.deleteMany();
  await prisma.organizerProfile.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({ data: { email: 'admin@truerep.local', role: Role.ADMIN } });

  const org1 = await prisma.user.create({
    data: {
      email: 'hello@riverfrontfest.com', role: Role.ORGANIZER,
      organizerProfile: { create: { orgName: 'Riverfront Fest LLC', contactEmail: 'hello@riverfrontfest.com', verified: true, socialLinks: [] } }
    }
  });

  const org2 = await prisma.user.create({
    data: {
      email: 'events@midtownpopup.co', role: Role.ORGANIZER,
      organizerProfile: { create: { orgName: 'Midtown Popups', contactEmail: 'events@midtownpopup.co', verified: false, socialLinks: [] } }
    }
  });

  const vendors = await Promise.all([
    prisma.user.create({ data: { email: 'vendor1@truerep.local', role: Role.VENDOR, vendorProfile: { create: { displayName: 'Wildflower Studio', bio: 'Handmade ceramics and florals', categories: ['artisan'], socialLinks: [], gallery: [] } } } }),
    prisma.user.create({ data: { email: 'vendor2@truerep.local', role: Role.VENDOR, vendorProfile: { create: { displayName: 'Oak & Ember Foods', bio: 'Small-batch sauces and jams', categories: ['food'], socialLinks: [], gallery: [] } } } })
  ]);

  const cityData = [
    { city: 'Austin', state: 'TX', lat: 30.2672, lng: -97.7431 },
    { city: 'Nashville', state: 'TN', lat: 36.1627, lng: -86.7816 },
    { city: 'Portland', state: 'OR', lat: 45.5152, lng: -122.6784 }
  ];

  for (let i = 0; i < 25; i++) {
    const c = cityData[i % cityData.length];
    const organizerId = i % 2 === 0 ? org1.id : org2.id;
    const start = new Date(Date.now() + (i + 7) * 24 * 60 * 60 * 1000);
    const end = new Date(start.getTime() + 2 * 24 * 60 * 60 * 1000);
    const deadline = new Date(start.getTime() - 10 * 24 * 60 * 60 * 1000);

    await prisma.event.create({
      data: {
        organizerId,
        title: `${c.city} Makers Market #${i + 1}`,
        description: 'Curated local vendor event with strong foot traffic and family-friendly setup.',
        startDate: start,
        endDate: end,
        deadline,
        fee: 50 + (i % 8) * 25,
        addressLine1: `${100 + i} Main St`,
        city: c.city,
        state: c.state,
        postalCode: '00000',
        lat: c.lat + i * 0.01,
        lng: c.lng + i * 0.01,
        indoor: i % 3 === 0,
        outdoor: true,
        juried: i % 2 === 0,
        electricity: i % 4 === 0,
        categories: i % 2 === 0 ? ['artisan', 'vintage'] : ['food', 'services'],
        amenities: ['parking', 'restrooms'],
        rules: 'No amplified music without approval.',
        applicationType: i % 4 === 0 ? ApplicationType.EXTERNAL : ApplicationType.IN_APP,
        externalApplyUrl: i % 4 === 0 ? 'https://example.com/apply' : null,
        published: i % 5 !== 0
      }
    });
  }

  await prisma.subscription.createMany({ data: [
    { userId: vendors[0].id, type: 'vendor', status: 'active' },
    { userId: org1.id, type: 'organizer', status: 'active' }
  ]});

  console.log({ admin: admin.email, organizers: [org1.email, org2.email], vendors: vendors.map(v => v.email) });
}

main().finally(async () => prisma.$disconnect());

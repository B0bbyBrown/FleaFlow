import { PrismaClient, Role, Category, Condition, OrderStatus, PickupMethod } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";
import path from "node:path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  throw new Error("Set DATABASE_URL in .env.local");
}

const adapter = new PrismaPg(dbUrl);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...\n");

  // ── Clean existing data (order matters for FK constraints) ──
  const tables = [
    () => prisma.orderItem.deleteMany(),
    () => prisma.order.deleteMany(),
    () => prisma.product.deleteMany(),
    () => prisma.vendorProfile.deleteMany(),
    () => prisma.address.deleteMany(),
    () => prisma.marketEvent.deleteMany(),
    () => prisma.account.deleteMany(),
    () => prisma.session.deleteMany(),
    () => prisma.verificationToken.deleteMany(),
    () => prisma.user.deleteMany(),
  ];
  for (const del of tables) {
    try { await del(); } catch { /* table may not exist yet after fresh reset */ }
  }
  console.log("Cleared existing data.");

  const pw = await hash("password123", 12);

  // ── Admin ──
  const admin = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@fleaflow.co.za",
      password: pw,
      role: Role.ADMIN,
    },
  });
  console.log(`Created admin: ${admin.email}`);

  // ── Vendors ──
  const vendorData = [
    {
      name: "Sarah van der Merwe",
      email: "sarah@fleaflow.co.za",
      bio: "I've been collecting and restoring vintage furniture along the Garden Route for 15 years. Every piece has a story — I just help tell it.",
      stall: "Stall A3 — Knysna Saturday Market",
    },
    {
      name: "Thabo Nkosi",
      email: "thabo@fleaflow.co.za",
      bio: "Local artist and craftsman from George. I create handmade wooden homeware and decor using reclaimed indigenous timber from the Garden Route forests.",
      stall: "Stall B7 — Wilderness Village Market",
    },
    {
      name: "Lize Joubert",
      email: "lize@fleaflow.co.za",
      bio: "Vintage clothing enthusiast from Sedgefield. I curate pre-loved fashion from the 60s to 90s — all hand-picked and lovingly restored.",
      stall: "Stall C1 — Sedgefield Wild Oats Market",
    },
    {
      name: "James McAllister",
      email: "james@fleaflow.co.za",
      bio: "Retired teacher turned book collector. I have over 3,000 second-hand books, vinyl records, and rare finds in my Plett shop.",
      stall: "Stall D5 — Plett Market Square",
    },
    {
      name: "Anele Dlamini",
      email: "anele@fleaflow.co.za",
      bio: "I make handcrafted jewellery and beadwork inspired by Xhosa tradition and Garden Route nature. Every piece is one-of-a-kind.",
      stall: "Stall E2 — Mossel Bay Craft Market",
    },
  ];

  const vendors: Array<{ userId: string; profileId: string; name: string }> = [];

  for (const v of vendorData) {
    const user = await prisma.user.create({
      data: {
        name: v.name,
        email: v.email,
        password: pw,
        role: Role.VENDOR,
      },
    });
    const profile = await prisma.vendorProfile.create({
      data: {
        userId: user.id,
        bio: v.bio,
        marketStall: v.stall,
        isApproved: true,
        approvedAt: new Date(),
        setupFeePaid: true,
      },
    });
    vendors.push({ userId: user.id, profileId: profile.id, name: v.name });
    console.log(`Created vendor: ${v.name}`);
  }

  // ── Customers ──
  const customerData = [
    { name: "Lisa Thompson", email: "lisa@example.com", town: "Knysna" },
    { name: "David Botha", email: "david@example.com", town: "George" },
    { name: "Nomsa Khumalo", email: "nomsa@example.com", town: "Wilderness" },
    { name: "Ryan Petersen", email: "ryan@example.com", town: "Plettenberg Bay" },
    { name: "Zanele Mthembu", email: "zanele@example.com", town: "Mossel Bay" },
    { name: "Emma Richards", email: "emma@example.com", town: "Sedgefield" },
    { name: "Pieter de Villiers", email: "pieter@example.com", town: "Knysna" },
    { name: "Ayanda Sithole", email: "ayanda@example.com", town: "George" },
  ];

  const customers: Array<{ id: string; name: string }> = [];

  for (const c of customerData) {
    const user = await prisma.user.create({
      data: {
        name: c.name,
        email: c.email,
        password: pw,
        role: Role.CUSTOMER,
      },
    });
    await prisma.address.create({
      data: {
        userId: user.id,
        street: `${Math.floor(Math.random() * 200) + 1} Main Road`,
        suburb: c.town === "Knysna" ? "The Heads" : c.town === "George" ? "Heatherpark" : "Central",
        town: c.town,
        province: "Western Cape",
        postalCode: String(6500 + Math.floor(Math.random() * 100)),
        isDefault: true,
      },
    });
    customers.push({ id: user.id, name: c.name! });
    console.log(`Created customer: ${c.name}`);
  }

  // ── Products ──
  const productData = [
    // Sarah — Vintage Furniture
    { vendorIdx: 0, title: "Mid-Century Teak Sideboard", description: "Beautifully restored 1960s teak sideboard sourced from a Knysna estate. Features original brass handles, two sliding doors, and three internal shelves. Minor patina adds character. 160cm wide, 45cm deep, 80cm tall.", price: 4500, category: Category.FURNITURE, condition: Condition.GOOD, qty: 1 },
    { vendorIdx: 0, title: "Vintage Yellow Wood Desk", description: "Handsome Cape Yellow Wood writing desk from the 1940s. Original dovetail joints and turned legs. Includes one deep drawer and two shallow drawers. Perfect for a home office with character.", price: 6200, category: Category.FURNITURE, condition: Condition.GOOD, qty: 1 },
    { vendorIdx: 0, title: "Pair of Retro Armchairs", description: "Matching pair of 1970s armchairs reupholstered in olive linen. Solid stinkwood frames. Super comfortable and perfect for a reading nook or lounge.", price: 3800, category: Category.FURNITURE, condition: Condition.LIKE_NEW, qty: 1 },
    { vendorIdx: 0, title: "Art Deco Mirror — Bevelled Glass", description: "Stunning art deco wall mirror with bevelled glass and a geometric wooden frame. 90cm x 60cm. Ready to hang. Slight foxing around edges adds authenticity.", price: 1200, category: Category.VINTAGE, condition: Condition.GOOD, qty: 1 },

    // Thabo — Handmade Homeware
    { vendorIdx: 1, title: "Hand-Carved Yellowwood Salad Bowl", description: "Large salad bowl carved from a single piece of reclaimed Garden Route yellowwood. Food-safe finish with natural grain patterns. Each piece is unique. Approx 30cm diameter.", price: 650, category: Category.CRAFTS, condition: Condition.NEW, qty: 5 },
    { vendorIdx: 1, title: "Driftwood Candle Holders (Set of 3)", description: "Set of three candle holders crafted from Wilderness beach driftwood. Each piece is hand-selected, sanded smooth, and fitted with brass candle cups. Heights vary 15–25cm.", price: 420, category: Category.CRAFTS, condition: Condition.NEW, qty: 8 },
    { vendorIdx: 1, title: "Reclaimed Wood Cutting Board", description: "Beautiful end-grain cutting board made from reclaimed stinkwood and yellowwood. Finished with food-safe mineral oil. 40cm x 30cm. Each board has its own unique pattern.", price: 380, category: Category.HOME, condition: Condition.NEW, qty: 12 },
    { vendorIdx: 1, title: "Handmade Wooden Coasters (Set of 6)", description: "Set of six coasters made from off-cuts of indigenous wood. Each coaster features a different timber: yellowwood, stinkwood, blackwood, ironwood, candlewood, and white pear. Cork-backed.", price: 220, category: Category.HOME, condition: Condition.NEW, qty: 15 },
    { vendorIdx: 1, title: "Indigenous Timber Wall Clock", description: "Wall clock with a hand-turned face made from Garden Route blackwood. Quartz movement. 25cm diameter. A functional piece of local art for any room.", price: 550, category: Category.CRAFTS, condition: Condition.NEW, qty: 6 },

    // Lize — Vintage Clothing
    { vendorIdx: 2, title: "1970s Floral Midi Dress", description: "Gorgeous 70s midi dress with bold floral print. Original zipper and belt. Size fits modern M/L. In excellent condition — no stains, tears, or fading. Perfect for Sunday markets.", price: 350, category: Category.CLOTHING, condition: Condition.GOOD, qty: 1 },
    { vendorIdx: 2, title: "Vintage Levi's 501 — W32 L32", description: "Classic Levi's 501 jeans, made in USA label. Medium wash with natural fading. W32 L32. Button fly. These are the real deal — proper vintage denim.", price: 580, category: Category.CLOTHING, condition: Condition.GOOD, qty: 1 },
    { vendorIdx: 2, title: "80s Leather Bomber Jacket", description: "Men's brown leather bomber jacket from the 80s. Buttery soft lambskin with original ribbed cuffs and waistband. Size L. Minor scuffing on elbows adds to the vintage look.", price: 950, category: Category.CLOTHING, condition: Condition.FAIR, qty: 1 },
    { vendorIdx: 2, title: "Retro Silk Scarf — Geometric Print", description: "Large silk scarf with a bold 60s geometric print in teal, orange, and cream. 90cm x 90cm. Hand-rolled edges. Can be worn as a headscarf, necktie, or bag accessory.", price: 180, category: Category.CLOTHING, condition: Condition.LIKE_NEW, qty: 1 },
    { vendorIdx: 2, title: "Vintage Adidas Track Jacket — Red", description: "Classic 80s Adidas track jacket in red with the original three white stripes. Zip front, two pockets. Size M. Trefoil logo on back. Excellent condition for its age.", price: 420, category: Category.CLOTHING, condition: Condition.GOOD, qty: 1 },

    // James — Books & Records
    { vendorIdx: 3, title: "First Edition — Cry, the Beloved Country", description: "Alan Paton's masterpiece, first edition 1948 Jonathan Cape printing. Dust jacket has some wear but the book itself is in good condition. A significant piece of South African literary history.", price: 2800, category: Category.COLLECTIBLES, condition: Condition.FAIR, qty: 1 },
    { vendorIdx: 3, title: "Vinyl — Miriam Makeba's Pata Pata (Original)", description: "Original 1967 pressing of Miriam Makeba's Pata Pata on Reprise Records. Vinyl grades VG+, sleeve grades VG. A South African classic that still sounds incredible.", price: 750, category: Category.COLLECTIBLES, condition: Condition.GOOD, qty: 1 },
    { vendorIdx: 3, title: "Box Set — Complete Tolkien (1970s)", description: "Four-book box set: The Hobbit + Lord of the Rings trilogy. 1970s Unwin paperback editions with original artwork. Box has shelf wear but books are clean and tight.", price: 450, category: Category.COLLECTIBLES, condition: Condition.GOOD, qty: 1 },
    { vendorIdx: 3, title: "Stack of 20 Vintage Penguin Classics", description: "Twenty assorted Penguin Classics from the 50s–70s. Includes Orwell, Austen, Dickens, Hardy, and more. Orange and cream covers. Great for a shelf display or actual reading.", price: 380, category: Category.COLLECTIBLES, condition: Condition.FAIR, qty: 1 },
    { vendorIdx: 3, title: "Vinyl — Hugh Masekela's Hope (2LP)", description: "Hugh Masekela's legendary live album Hope on double vinyl. 1994 pressing. Incredible recording of Stimela and Grazing in the Grass. Near-mint condition.", price: 620, category: Category.COLLECTIBLES, condition: Condition.LIKE_NEW, qty: 1 },

    // Anele — Jewellery & Beadwork
    { vendorIdx: 4, title: "Xhosa-Inspired Beaded Choker", description: "Handcrafted beaded choker necklace inspired by traditional Xhosa designs. Turquoise, white, and copper seed beads on a wire frame. Adjustable clasp. Each piece takes approximately 8 hours to create.", price: 280, category: Category.CRAFTS, condition: Condition.NEW, qty: 10 },
    { vendorIdx: 4, title: "Fynbos Silver Pendant Necklace", description: "Sterling silver pendant shaped like a King Protea, hand-cast and finished. Comes on a 45cm sterling chain. Inspired by the fynbos of the Garden Route. Each pendant is slightly unique.", price: 680, category: Category.CRAFTS, condition: Condition.NEW, qty: 4 },
    { vendorIdx: 4, title: "Beaded Cuff Bracelet — Ocean Colours", description: "Wide beaded cuff bracelet in shades of ocean blue, seafoam green, and sandy gold. Inspired by the beaches between Wilderness and Sedgefield. Stretchy inner band for comfortable fit.", price: 190, category: Category.CRAFTS, condition: Condition.NEW, qty: 15 },
    { vendorIdx: 4, title: "Hand-Hammered Copper Earrings", description: "Drop earrings in hand-hammered copper with a natural patina finish. 4cm long. Hypoallergenic hooks. Lightweight and perfect for everyday wear or special occasions.", price: 150, category: Category.CRAFTS, condition: Condition.NEW, qty: 20 },
    { vendorIdx: 4, title: "Beaded Table Runner — Earth Tones", description: "Beautiful hand-beaded table runner in warm earth tones: terracotta, cream, olive, and black. 120cm x 30cm. Takes over 40 hours to craft. A statement piece for any dining table.", price: 1200, category: Category.HOME, condition: Condition.NEW, qty: 2 },
  ];

  const products: Array<{ id: string; price: number; vendorIdx: number }> = [];

  for (const p of productData) {
    const product = await prisma.product.create({
      data: {
        title: p.title,
        description: p.description,
        price: p.price,
        images: [
          `https://placehold.co/600x400/f5e8d3/c2410c?text=${encodeURIComponent(p.title.slice(0, 20))}`,
          `https://placehold.co/600x400/e5e7eb/374151?text=Detail+Shot`,
        ],
        category: p.category,
        condition: p.condition,
        quantity: p.qty,
        isAvailable: true,
        isApproved: true,
        vendorId: vendors[p.vendorIdx].profileId,
      },
    });
    products.push({ id: product.id, price: p.price, vendorIdx: p.vendorIdx });
  }
  console.log(`\nCreated ${products.length} products across ${vendors.length} vendors.`);

  // ── Orders ──
  const orderConfigs = [
    { customerIdx: 0, items: [{ pIdx: 0, qty: 1 }], method: PickupMethod.PICKUP, status: OrderStatus.COMPLETED, location: "Knysna Saturday Market" },
    { customerIdx: 1, items: [{ pIdx: 4, qty: 2 }, { pIdx: 6, qty: 1 }], method: PickupMethod.DELIVERY, status: OrderStatus.COMPLETED, address: "45 York Street, Heatherpark, George, 6530" },
    { customerIdx: 2, items: [{ pIdx: 10, qty: 1 }], method: PickupMethod.PICKUP, status: OrderStatus.COMPLETED, location: "Sedgefield Wild Oats Market" },
    { customerIdx: 3, items: [{ pIdx: 15, qty: 1 }], method: PickupMethod.DELIVERY, status: OrderStatus.READY_FOR_PICKUP, address: "12 Beacon Way, Central, Plettenberg Bay, 6600" },
    { customerIdx: 4, items: [{ pIdx: 20, qty: 3 }, { pIdx: 22, qty: 2 }], method: PickupMethod.PICKUP, status: OrderStatus.CONFIRMED, location: "Mossel Bay Craft Market" },
    { customerIdx: 5, items: [{ pIdx: 5, qty: 1 }, { pIdx: 7, qty: 1 }], method: PickupMethod.DELIVERY, status: OrderStatus.PENDING, address: "8 Flamingo Street, Sedgefield, 6573" },
    { customerIdx: 6, items: [{ pIdx: 1, qty: 1 }], method: PickupMethod.PICKUP, status: OrderStatus.CONFIRMED, location: "Knysna Saturday Market" },
    { customerIdx: 7, items: [{ pIdx: 9, qty: 1 }, { pIdx: 12, qty: 1 }], method: PickupMethod.DELIVERY, status: OrderStatus.DELIVERING, address: "22 Cathedral Street, Heatherpark, George, 6530" },
    { customerIdx: 0, items: [{ pIdx: 21, qty: 1 }], method: PickupMethod.PICKUP, status: OrderStatus.PENDING, location: "Knysna Saturday Market" },
    { customerIdx: 3, items: [{ pIdx: 17, qty: 1 }, { pIdx: 18, qty: 1 }], method: PickupMethod.DELIVERY, status: OrderStatus.COMPLETED, address: "12 Beacon Way, Central, Plettenberg Bay, 6600" },
  ];

  for (const o of orderConfigs) {
    const items = o.items.map((i) => ({
      productId: products[i.pIdx].id,
      quantity: i.qty,
      priceAtTime: products[i.pIdx].price,
    }));
    const total = items.reduce((sum, i) => sum + Number(i.priceAtTime) * i.quantity, 0);

    await prisma.order.create({
      data: {
        buyerId: customers[o.customerIdx].id,
        total,
        status: o.status,
        pickupMethod: o.method,
        pickupLocation: o.location ?? null,
        deliveryAddress: o.address ?? null,
        deliveryFee: o.method === PickupMethod.DELIVERY ? 75 : null,
        marketDate: o.method === PickupMethod.PICKUP ? new Date(Date.now() + 7 * 86400000) : null,
        items: {
          create: items,
        },
      },
    });
  }
  console.log(`Created ${orderConfigs.length} orders.`);

  // ── Market Events ──
  const events = [
    { name: "Knysna Saturday Morning Market", date: new Date("2026-05-16T08:00:00"), location: "Knysna Waterfront, Main Street, Knysna" },
    { name: "Sedgefield Wild Oats Community Market", date: new Date("2026-05-16T07:30:00"), location: "Wild Oats Community Farmers Market, Sedgefield" },
    { name: "Wilderness Village Market", date: new Date("2026-05-17T09:00:00"), location: "Wilderness Village, George Road, Wilderness" },
    { name: "Mossel Bay Craft & Flea Market", date: new Date("2026-05-16T08:00:00"), location: "Diaz Museum Grounds, Mossel Bay" },
    { name: "Plett Market Square", date: new Date("2026-05-17T08:30:00"), location: "Main Street, Plettenberg Bay" },
    { name: "George Farmers Market", date: new Date("2026-05-16T07:00:00"), location: "PW Botha Boulevard, George" },
  ];

  for (const e of events) {
    await prisma.marketEvent.create({ data: e });
  }
  console.log(`Created ${events.length} market events.\n`);

  // ── Summary ──
  const userCount = await prisma.user.count();
  const productCount = await prisma.product.count();
  const orderCount = await prisma.order.count();
  const eventCount = await prisma.marketEvent.count();

  console.log("=== Seed Complete ===");
  console.log(`Users:    ${userCount} (1 admin, ${vendors.length} vendors, ${customers.length} customers)`);
  console.log(`Products: ${productCount}`);
  console.log(`Orders:   ${orderCount}`);
  console.log(`Events:   ${eventCount}`);
  console.log("\nLogin credentials:");
  console.log("  Admin:    admin@fleaflow.co.za / password123");
  console.log("  Vendor:   sarah@fleaflow.co.za / password123");
  console.log("  Customer: lisa@example.com     / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL!;
const adapter = new PrismaPg({ connectionString });
const client = new PrismaClient({ adapter });

async function seed() {
    const users = [
        { email: "john.doe@example.com", name: "John Doe" },
        { email: "jane.smith@gmail.com", name: "Jane Smith" },
        { email: "alex.kumar@yahoo.com", name: "Alex Kumar" },
    ];

    for (const user of users) {
        const created = await client.user.create({ data: user });
        console.log("Created user:", created);
    }

    console.log("Seeding complete!");
    process.exit(0);
}

seed();

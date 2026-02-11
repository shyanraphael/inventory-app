import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main(){
    const demoUserId = "77a41cf6-bfd6-44a5-bc79-518504cd4e6d";

    await prisma.product.createMany({
        data: Array.from({length:25}).map((_,i)=>({
            userId: demoUserId,
            name: `Product ${i+1}`,
            price: (Math.random()*90+10).toFixed(2),
            quantity: Math.floor(Math.random()*20),
            lowStockAt: 5,
            createdAt: new Date(Date.now()-1000*60*60*24*(i*5)),
        })),
    });

    console.log("Seed suceesfully planeted!");
    console.log(`Created 25 products for user id: ${demoUserId}`);
}

main()
    .catch((e)=>{
        console.error(e);
        process.exit(1);
    })
    .finally(async()=>{
        await prisma.$disconnect();
    });

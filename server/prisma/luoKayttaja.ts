import "dotenv/config";
import { createHash } from "node:crypto";
import { prisma } from "../lib/prisma.js";

async function main() {

    const salasana = createHash("sha256")
        .update("passu123")
        .digest("hex");

    await prisma.kayttaja.upsert({
        where: {
            tunnus: "Juuseri"
        },
        update: {
            salasana: salasana
        },
        create: {
            tunnus: "Juuseri",
            salasana: salasana
        }
    });

    console.log("Testikäyttäjä luotu onnistuneesti");
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
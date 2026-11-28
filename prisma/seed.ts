import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is required.");
}

const adapter = new PrismaPg({
    connectionString,
});

const prisma = new PrismaClient({
    adapter,
});

async function main() {
    await prisma.businessSettings.upsert({
        where: {
            id: "default",
        },

        update: {},

        create: {
            id: "default",

            businessName: "Ciao Salon",
            tagline: "The Art of Looking Sharp.",

            city: "Houston",
            state: "Texas",
            country: "USA",

            timezone: "America/Chicago",
            currency: "USD",

            bookingEnabled: true,

            slotIntervalMinutes: 15,
            minimumNoticeHours: 2,
            advanceBookingDays: 60,
            cancellationWindowHours: 24,

            depositEnabled: false,

            openingHours: {
                monday: {
                    isOpen: true,
                    open: "09:00",
                    close: "19:00",
                },
                tuesday: {
                    isOpen: true,
                    open: "09:00",
                    close: "19:00",
                },
                wednesday: {
                    isOpen: true,
                    open: "09:00",
                    close: "19:00",
                },
                thursday: {
                    isOpen: true,
                    open: "09:00",
                    close: "19:00",
                },
                friday: {
                    isOpen: true,
                    open: "09:00",
                    close: "19:00",
                },
                saturday: {
                    isOpen: true,
                    open: "09:00",
                    close: "18:00",
                },
                sunday: {
                    isOpen: false,
                    open: null,
                    close: null,
                },
            },
        },
    });

    console.log("Ciao Salon business settings initialized.");
}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
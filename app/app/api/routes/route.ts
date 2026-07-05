import {NextRequest , NextResponse } from "next/server";
import {PrismaClient} from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
    try{
        const video= await prisma.vide.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });
        return NextResponse.json(video);
    }catch (error) { 
        return NextResponse.json({error: "Failed to fetch videos"}, {status: 500})   
    }finally {
        await prisma.$disconnect();

    }
}
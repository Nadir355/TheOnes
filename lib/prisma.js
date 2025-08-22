import { PrismaClient } from "./generated/prisma"

export const db= new PrismaClient()


if (process.env.NODE_ENV!=="production") {
    globalThis.prisma=db
}
//Globalthis.prisma This global  variable ensure that the prisma client instance is
// reused across hot reload during development . Without this each time your application 
// reloads a new instance ofthe prisma client would be created , potentially landing
//to connection issue
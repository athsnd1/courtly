import prisma from "../config/prisma.config.js";


export async function getOrg (clerkOrgId: string) {

    const org = await prisma.organization.findUnique({
        where: {
            clerkOrgId
        }
    });

    if (!org) {
        throw new Error("Organization not found");
    }

    return org;

}
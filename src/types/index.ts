import { Customer, InsuranceProduct } from "@prisma/client";
export type CustomerWithProducts = Customer & { products: InsuranceProduct[] };

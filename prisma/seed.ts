import { PrismaClient, UrunTipi } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
  const hashed = await bcrypt.hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@sermenli.com" },
    update: {},
    create: { name: "Admin", email: "admin@sermenli.com", password: hashed },
  });
  const customers = [
    { ad:"Ahmet", soyad:"Yilmaz", tc_kimlik:"12345678901", telefon:"05321234567", email:"ahmet@example.com", dogum_tarihi:new Date("1985-03-15"), sehir:"Istanbul", cocuk_var_mi:true, cocuk_sayisi:2 },
    { ad:"Fatma", soyad:"Demir",  tc_kimlik:"98765432109", telefon:"05339876543", email:"fatma@example.com", dogum_tarihi:new Date("1990-07-22"), sehir:"Ankara",   cocuk_var_mi:false },
    { ad:"Mehmet",soyad:"Kaya",   tc_kimlik:"11223344556", telefon:"05551122334", email:"mehmet@example.com",dogum_tarihi:new Date("1978-11-30"), sehir:"Izmir",    cocuk_var_mi:true, cocuk_sayisi:1 },
  ];
  for (let i = 0; i < customers.length; i++) {
    const c = await prisma.customer.upsert({ where:{tc_kimlik:customers[i].tc_kimlik}, update:{}, create:customers[i] as any });
    await prisma.insuranceProduct.createMany({ skipDuplicates:true, data:[
      { customerId:c.id, urun_tipi:UrunTipi.Hayat,  police_no:`HAY-00${i+1}`, baslangic_tarihi:new Date("2024-01-01"), bitis_tarihi:new Date(Date.now()+10*86400000), prim_tutari:1200, sirket_adi:"Anadolu Sigorta", toplam_teminat:500000 },
      { customerId:c.id, urun_tipi:UrunTipi.Kasko,  police_no:`KAS-00${i+1}`, baslangic_tarihi:new Date("2024-03-01"), bitis_tarihi:new Date(Date.now()+45*86400000), prim_tutari:8500, sirket_adi:"Allianz" },
      { customerId:c.id, urun_tipi:UrunTipi.Trafik, police_no:`TRF-00${i+1}`, baslangic_tarihi:new Date("2024-01-15"), bitis_tarihi:new Date(Date.now()+6*86400000),  prim_tutari:750,  sirket_adi:"Zurich" },
    ]});
  }
  console.log("Seed tamamlandi! Giris: admin@sermenli.com / admin123");
}
main().catch(console.error).finally(()=>prisma.$disconnect());

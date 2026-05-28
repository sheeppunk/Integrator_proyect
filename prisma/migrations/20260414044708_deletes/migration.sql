-- DropForeignKey
ALTER TABLE "data" DROP CONSTRAINT "data_idInventario_fkey";

-- AddForeignKey
ALTER TABLE "data" ADD CONSTRAINT "data_idInventario_fkey" FOREIGN KEY ("idInventario") REFERENCES "Inventarios"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- CreateTable
CREATE TABLE "Inventarios" (
    "id" SERIAL NOT NULL,
    "NombreInventario" TEXT NOT NULL,
    "atributos" TEXT[],

    CONSTRAINT "Inventarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "data" (
    "id" SERIAL NOT NULL,
    "idInventario" INTEGER NOT NULL,
    "datos" JSONB NOT NULL,

    CONSTRAINT "data_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "data" ADD CONSTRAINT "data_idInventario_fkey" FOREIGN KEY ("idInventario") REFERENCES "Inventarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

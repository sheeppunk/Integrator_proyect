import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class DataService {
  constructor(private prisma: PrismaService) {}

  async postProducts(idinventory: number, data: any) {
    //console.log('idinventory:', idinventory);
    //console.log('datos:', data);

    const inventario = await this.prisma.inventarios.findUnique({
      where: { id: idinventory },
    });

    if (!inventario) {
      throw new NotFoundException(`Inventario id ${idinventory} no existe`);
    }

    const result = await this.prisma.data.create({
      data: {
        idInventario: idinventory,
        datos: data,
      },
    });

    //console.log(result);
    return result;
  }

  getProducts() {
    return this.prisma.data.findMany();
  }

  getspecificData(id: number) {
    return this.prisma.data.findUnique({
      where: { id },
    });
  }

  async deleteData(id: number) {
    return this.prisma.data.delete({
      where: { id },
    });
  }

  async deleteInventario(id: number) {
    return this.prisma.inventarios.delete({
      where: { id },
    });
  }
}

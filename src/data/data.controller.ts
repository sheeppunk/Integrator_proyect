import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { DataService } from './data.service';
import { PrismaService } from '../prisma.service';

@Controller('data')
export class DataController {
  constructor(
    private prisma: PrismaService,
    private dataService: DataService,
  ) {}

  @Post()
  async crearInventario() {
    const result = await this.prisma.inventarios.create({
      data: {
        NombreInventario: 'Hola',
        atributos: ['Nombre', 'ID', 'precio'],
      },
    });
    return result;
  }

  @Post('newInventory')
  async nuevoInventario(
    @Body('NombreInventario') inventario: string,
    @Body('atributos') atributos: string[],
  ) {
    const result = await this.prisma.inventarios.create({
      data: {
        NombreInventario: inventario,
        atributos: atributos,
      },
    });
  }

  @Get('getInventory')
  OtenerInventarios() {
    return this.prisma.inventarios.findMany();
  }

  @Get('getData')
  async getdata() {
    return this.dataService.getProducts();
  }

  @Post('newData')
  async newData(
    @Body('idInventario') idInventory: number,
    @Body('datos') datos: JSON,
  ) {
    this.dataService.postProducts(Number(idInventory), datos);
  }

  @Delete('deleteData/:id')
  async deleteData(@Param('id', ParseIntPipe) id: number) {
    return this.dataService.deleteData(id);
  }

  @Delete('deleteInventory/:id')
  async deleteInventario(@Param('id', ParseIntPipe) id: number) {
    return this.dataService.deleteInventario(id);
  }

  @Get('/:id')
  async getDataById(@Param('id', ParseIntPipe) id: number) {
    return this.dataService.getspecificData(id);
  }
}

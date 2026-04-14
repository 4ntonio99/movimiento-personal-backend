import { Controller, Get, Param, Patch, Post, Body } from '@nestjs/common';
import { AdscripcionService } from '../../application/services/adscripcion.service';

@Controller('adscripciones')
export class AdscripcionController {
  constructor(private readonly adscripcionService: AdscripcionService) {}

  @Get()
  async getAll() {
    return await this.adscripcionService.findAll();
  }

  @Get('legacy/:legacyId')
  async getByLegacy(@Param('legacyId') legacyId: string) {
    return await this.adscripcionService.findByLegacyId(legacyId);
  }

  //PSOT
  @Post()
  async create(@Body() body: { legacyId: string; name: string }) {
    return await this.adscripcionService.create(body);
  }
  
}
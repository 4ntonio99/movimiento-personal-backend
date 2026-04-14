import { Controller, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdscripcionEntity } from './infrastructure/persistence/adscripcion.entity';
import { AdscripcionSyncService } from './infrastructure/sync/adscripcion-sync.service';
import { AdscripcionCommand } from './infrastructure/sync/adscripcion.command';
import { PuestoEntity } from './infrastructure/persistence/puesto.entity';
import { PuestoSyncService } from './infrastructure/sync/puesto-sync.service';
import { PuestoCommand } from './infrastructure/sync/puesto.command';
import { MovPerEntity } from './infrastructure/persistence/mov-per.entity';
import { MovPerSyncService } from './infrastructure/sync/mov-per-sync.service';
import { MovPerCommand } from './infrastructure/sync/mov-per.command';
import { RangoSyncService } from './infrastructure/sync/rango-sync.service';
import { RangoCommand } from './infrastructure/sync/rango.command';
import { RangoEntity } from './infrastructure/persistence/rango.entity';
import { AdscripcionController } from './infrastructure/controllers/adscripcion.controller';
import { AdscripcionService } from './application/services/adscripcion.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([AdscripcionEntity, PuestoEntity, MovPerEntity, RangoEntity]), // Habilita el repositorio para MySQL
  ],
  controllers: [
    AdscripcionController
  ],
  providers: [
    AdscripcionSyncService, 
    AdscripcionCommand,
    AdscripcionService,
    PuestoSyncService,
    PuestoCommand,
    MovPerSyncService,
    MovPerCommand,
    RangoSyncService,
    RangoCommand
  ],
})
export class StaffMovementModule {}
import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PROGRESS_CONNECTION } from '../../../../database/progress-odbc.provider';
import { AdscripcionEntity } from '../persistence/adscripcion.entity';

@Injectable()
export class AdscripcionSyncService {
  constructor(
    @Inject(PROGRESS_CONNECTION) private readonly progress: any,
    @InjectRepository(AdscripcionEntity)
    private readonly mysqlRepo: Repository<AdscripcionEntity>,
  ) {}

  async syncAll() {
  console.log('--- Iniciando proceso de espejo ---');
  try {
    // 1. Extraer de Progress
    const data = await this.progress.query('SELECT adscrip, "desc-adsc" FROM PUB."Cata-adsc"');
    console.log(`Datos recibidos de Progress: ${data.length} filasFound.`);

    // 2. Insertar en MySQL
    for (const row of data) {
      await this.mysqlRepo.upsert(
        {
          legacyId: String(row.adscrip),
          name: row['desc-adsc'],
        },
        ['legacyId'],
      );
    }
    console.log('✅ Sincronización exitosa en MySQL.');
  } catch (error) {
    console.error('❌ Error detallado:', error);
  }
}

}

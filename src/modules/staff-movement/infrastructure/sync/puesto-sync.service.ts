import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PROGRESS_CONNECTION } from '../../../../database/progress-odbc.provider';
import { PuestoEntity } from '../persistence/puesto.entity';

@Injectable()
export class PuestoSyncService {
  constructor(
    @Inject(PROGRESS_CONNECTION) private readonly progress: any,
    @InjectRepository(PuestoEntity)
    private readonly mysqlRepo: Repository<PuestoEntity>,
  ) {}

  async syncAll() {
    console.log('--- Iniciando espejo de Puestos ---');
    try {
      const data = await this.progress.query('SELECT puesto, "puesto-desc" FROM PUB."Cata-pues"');
console.log(`Puestos encontrados en Progress: ${data.length}`);

for (const row of data) {
  const descripcion = row['puesto-desc'] || row['puesto_desc'] || row['Puesto-desc'];

  await this.mysqlRepo.upsert(
    {
      legacyId: String(row.puesto),
      name: descripcion,
    },
    ['legacyId'],
        );
      }
      console.log('✅ Sincronización de Puestos completada.');
    } catch (error) {
      console.error('❌ Error sincronizando puestos:', error);
    }
  }
}

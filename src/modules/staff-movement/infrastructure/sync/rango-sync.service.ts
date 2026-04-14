import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PROGRESS_CONNECTION } from '../../../../database/progress-odbc.provider';
import { RangoEntity } from '../persistence/rango.entity';

@Injectable()
export class RangoSyncService {
  constructor(
    @Inject(PROGRESS_CONNECTION) private readonly progress: any,
    @InjectRepository(RangoEntity)
    private readonly mysqlRepo: Repository<RangoEntity>,
  ) {}

  async syncRango() {
    console.log('Iniciando sincronización de tabla-rang...');

    const query = `
      SELECT "nivel", "imp-nivel", "imp-rang", "imp-comp" 
      FROM PUB."tabla-rang"
    `;

    try {
      const data = await this.progress.query(query);
      console.log(`Registros encontrados en Progress: ${data.length}`);

      if (!data || data.length === 0) return;

      const entities = data.map((row, index) => ({
        id_unico: index + 1,
        nivel: row['nivel'],
        imp_nivel: row['imp-nivel'],
        imp_rang: row['imp-rang'], 
        imp_comp: row['imp-comp']
      }));

      await this.mysqlRepo.query('TRUNCATE TABLE tabla_rang');
      await this.mysqlRepo.save(entities, { chunk: 500 });

      console.log('✅ Sincronización de tabla-rang finalizada con éxito.');
    } catch (error) {
      console.error('❌ Error en tabla-rang:', error.message);
    }
  }
}

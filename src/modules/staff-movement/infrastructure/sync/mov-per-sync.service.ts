import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PROGRESS_CONNECTION } from '../../../../database/progress-odbc.provider';
import { MovPerEntity } from '../persistence/mov-per.entity';

@Injectable()
export class MovPerSyncService {
  constructor(
    @Inject(PROGRESS_CONNECTION) private readonly progress: any,
    @InjectRepository(MovPerEntity)
    private readonly mysqlRepo: Repository<MovPerEntity>,
  ) {}

  async syncAll() {
    console.log('Iniciando curación y carga total de mov-per...');

    // 1. Query con todos los campos del diccionario
    // Protegemos "obs" con SUBSTRING para evitar el error de longitud
    const query = `
      SELECT 
        "folio", "fec-mov", "no-qna", "tip-mov", "rfc", "ads-ant", "ads-act", 
        "puesto", "rango", "percep-a", "nombre", "sexo", "tip-con", "tipo", 
        "cves", "imp", "f-alta", "f-term", "reemp", "h-mat", "h-ves", 
        "horario", "tarj", "cta-ban", "docum_ok", "tot-per", "curp",
        SUBSTRING("obs", 1, 2000) AS "obs"
      FROM PUB."mov-per"
    `;

    try {
      // 2. Ejecutar consulta en Progress
      const data = await this.progress.query(query);
      const totalRecords = data.length;
      console.log(`📦 Datos obtenidos de Progress: ${totalRecords} registros`);

      if (!data || totalRecords === 0) {
        console.log('⚠️ No se encontraron registros para procesar.');
        return;
      }

      // 3. Mapeo manual de campos (Traducción de guion medio a guion bajo)
      const entities = data.map((row, index) => ({
        id_unico: index + 1, // Generamos ID secuencial para orden
        folio: row['folio'],
        fec_mov: row['fec-mov'],
        no_qna: row['no-qna'],
        tip_mov: row['tip-mov'],
        rfc: row['rfc'],
        ads_ant: row['ads-ant'],
        ads_act: row['ads-act'],
        puesto: row['puesto'],
        rango: row['rango'],
        percep_a: String(row['percep-a'] || ''),
        nombre: row['nombre'],
        sexo: row['sexo'],
        tip_con: row['tip-con'],
        tipo: row['tipo'],
        cves: row['cves'],
        imp: String(row['imp'] || ''),
        f_alta: row['f-alta'],
        f_term: row['f-term'],
        reemp: row['reemp'],
        h_mat: row['h-mat'],
        h_ves: row['h-ves'],
        horario: row['horario'],
        tarj: row['tarj'],
        cta_ban: row['cta-ban'],
        docum_ok: row['docum_ok'],
        tot_per: String(row['tot-per'] || ''),
        curp: row['curp'],
        obs: row['obs'] || '' // Campo curado
      }));

      // 4. Guardado por bloques
      console.log('Limpiando y guardando en MySQL (bloques de 1000)...');
      
      // Nota: save() con chunk evita el error de "Packet too large"
      await this.mysqlRepo.save(entities, { chunk: 1000 });

      console.log(`✅ ¡Sincronización exitosa! ${totalRecords} registros curados.`);

    } catch (error) {
      console.error('❌ Error fatal durante la sincronización:', error.message);
      throw error;
    }
  }
}

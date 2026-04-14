import { Command, CommandRunner } from 'nest-commander';
import { RangoSyncService } from '../sync/rango-sync.service';

@Command({ 
  name: 'sync:rango', 
  description: 'Sincroniza la tabla de rangos e importes desde Progress a MySQL' 
})
export class RangoCommand extends CommandRunner {
  constructor(private readonly rangoService: RangoSyncService) {
    super();
  }

  async run(): Promise<void> {
    console.log('--- Iniciando Proceso de Rangos ---');
    try {
      await this.rangoService.syncRango();
      console.log('✨ Proceso de rangos finalizado exitosamente.');
    } catch (error) {
      console.error('❌ Error durante la ejecución del comando:', error.message);
    }
  }
}

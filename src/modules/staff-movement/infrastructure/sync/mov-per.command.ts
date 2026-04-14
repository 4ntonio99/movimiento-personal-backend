import { Command, CommandRunner } from 'nest-commander';
import { MovPerSyncService } from './mov-per-sync.service';

@Command({ 
  name: 'sync:movper', 
  description: 'Sincronización masiva de movimientos de personal desde Progress' 
})
export class MovPerCommand extends CommandRunner {
  constructor(private readonly syncService: MovPerSyncService) {
    super();
  }

  async run(): Promise<void> {
    console.log('Iniciando comando de sincronización de movimientos...');
    try {
      await this.syncService.syncAll();
      console.log('✨ Proceso finalizado exitosamente.');
    } catch (error) {
      console.error('❌ Error durante la ejecución del comando:', error.message);
    }
  }
}
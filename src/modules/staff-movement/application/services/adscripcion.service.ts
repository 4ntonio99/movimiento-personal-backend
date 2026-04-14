import { Injectable, NotFoundException, Inject} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdscripcionEntity } from '../../infrastructure/persistence/adscripcion.entity';

@Injectable()
export class AdscripcionService {
  constructor(
    @InjectRepository(AdscripcionEntity)
    private readonly repository: Repository<AdscripcionEntity>,
    @Inject('PROGRESS_CONNECTION') private readonly progressConnection: any,
  ) {}

  //Get ALL
  async findAll() {
    return await this.repository.find({
      order: { id: 'ASC' } 
    });
  }

  //Get one
  async findByLegacyId(legacyId: string) {
    const record = await this.repository.findOne({ where: { legacyId } });
    if (!record) {
      throw new NotFoundException(`Adscripción con clave original ${legacyId} no encontrada`);
    }
    return record;
  }

 // Dual PUT
  async create(data: { legacyId: string; name: string }) {
    // 1. ESCRIBIR EN PROGRESS (Prioridad oficial)
    // Usamos PUB para el esquema de Progress OpenEdge

    const queryProgress = `INSERT INTO PUB."Cata-adsc" ("adscrip", "desc-adsc") VALUES ('${data.legacyId}', '${data.name}')`;
    
    try {
      await this.progressConnection.query(queryProgress);
    } catch (error) {
      // Si Progress falla (ej. legacyId duplicado), detenemos todo
      throw new Error(`Error en Base de Datos Maestra (Progress): ${error.message}`);
    }

    // 2. ESCRIBIR EN MYSQL (Reflejo temporal)
    // Generamos un ID negativo aleatorio para marcarlo como "En espera de sync"
    const tempId = Math.floor(Math.random() * -10000);

    const newAdscripcion = this.repository.create({
      id: tempId,
      legacyId: data.legacyId,
      name: data.name
    });

    return await this.repository.save(newAdscripcion);
  }
}
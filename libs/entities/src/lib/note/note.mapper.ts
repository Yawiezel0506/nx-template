import { Injectable } from '@nestjs/common';

import { Note as NoteDTO } from '@commerce/dtos';

import { Note } from './note.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class NoteMapper extends BaseTmfMapper<Note, NoteDTO> {
  toDTO(doc: Note): NoteDTO {
    const dto: NoteDTO = {
      text: doc.text,
    };

    if (doc.id) {
      dto.id = doc.id;
    }
    if (doc.author) {
      dto.author = doc.author;
    }
    if (doc.date) {
      dto.date = doc.date;
    }
    if (doc['@baseType']) {
      dto['@baseType'] = doc['@baseType'];
    }
    if (doc['@schemaLocation']) {
      dto['@schemaLocation'] = doc['@schemaLocation'];
    }
    if (doc['@type']) {
      dto['@type'] = doc['@type'];
    }

    return dto;
  }
}

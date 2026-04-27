import { TestBed } from '@angular/core/testing';

import { PacienteServices } from './paciente.services';

describe('PacienteServices', () => {
  let service: PacienteServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PacienteServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

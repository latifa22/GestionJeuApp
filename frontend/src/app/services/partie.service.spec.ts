import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { PartieService } from './partie.service';

describe('PartieService', () => {
  let service: PartieService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(PartieService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
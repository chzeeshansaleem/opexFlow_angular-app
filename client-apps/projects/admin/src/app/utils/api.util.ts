import { isDevMode } from '@angular/core';

export const apiUrl = isDevMode() ? 'http://localhost:3001' : '/api';

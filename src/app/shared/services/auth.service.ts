import { Service } from '@angular/core';
import { LoginFields } from '../interfaces/auth.interface';

@Service()
export class AuthService {
  async login(cred: LoginFields): Promise<boolean> {
    return false;
  }
}

import { AuthService } from './auth-service';

describe('AuthService', () => {
  it('should create an instance', () => {
    const directive = new AuthService();
    expect(directive).toBeTruthy();
  });
});

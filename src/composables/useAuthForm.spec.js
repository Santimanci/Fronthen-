import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthForm } from './useAuthForm';

describe('useAuthForm composable', () => {
  let authForm;

  beforeEach(() => {
    authForm = useAuthForm();
  });

  it('should initialize with empty errors', () => {
    expect(authForm.errors.value).toEqual({});
    expect(authForm.hasErrors.value).toBe(false);
  });

  it('should validate required email correctly', () => {
    expect(authForm.validateRequiredEmail('')).toBe('El email es obligatorio');
    expect(authForm.validateRequiredEmail('  ')).toBe('El email es obligatorio');
    expect(authForm.validateRequiredEmail('invalid-email')).toBe('Email inválido');
    expect(authForm.validateRequiredEmail('test@test')).toBe('Email inválido');
    expect(authForm.validateRequiredEmail('test@cosmos.com')).toBe('');
  });

  it('should validate a generic required field', () => {
    expect(authForm.validateRequired('')).toBe('Campo es obligatorio');
    expect(authForm.validateRequired(' ', 'Contraseña')).toBe('Contraseña es obligatorio');
    expect(authForm.validateRequired('valid password', 'Contraseña')).toBe('');
  });

  it('should set an error and update hasErrors', () => {
    authForm.setErrors({ email: 'Email inválido', password: 'Campo es obligatorio' });
    expect(authForm.errors.value).toEqual({ email: 'Email inválido', password: 'Campo es obligatorio' });
    expect(authForm.hasErrors.value).toBe(true);
  });

  it('should clear a specific error', () => {
    authForm.setErrors({ email: 'Email inválido', password: 'Campo es obligatorio' });
    authForm.clearError('email');
    expect(authForm.errors.value).toEqual({ password: 'Campo es obligatorio' });
    expect(authForm.hasErrors.value).toBe(true);
  });

  it('should clear all errors', () => {
    authForm.setErrors({ email: 'Email inválido', password: 'Campo es obligatorio' });
    authForm.clearAllErrors();
    expect(authForm.errors.value).toEqual({});
    expect(authForm.hasErrors.value).toBe(false);
  });
});

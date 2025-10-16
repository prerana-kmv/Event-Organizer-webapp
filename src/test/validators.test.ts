import { describe, it, expect } from 'vitest'
import { validateName, validateEmail, validatePhone, validateStudentId } from '../utils/validators'

describe('validators', () => {
  it('validateName accepts non-empty strings', () => {
    expect(validateName('John Doe')).toBe(true)
    expect(validateName('  ')).toBe(false)
    expect(validateName('')).toBe(false)
  })

  it('validateEmail accepts valid email patterns', () => {
    expect(validateEmail('student@college.edu')).toBe(true)
    expect(validateEmail('test@example.com')).toBe(true)
    expect(validateEmail('invalid')).toBe(false)
    expect(validateEmail('@example.com')).toBe(false)
  })

  it('validatePhone accepts 10-digit phone', () => {
    expect(validatePhone('1234567890')).toBe(true)
    expect(validatePhone('123456789')).toBe(false)
    expect(validatePhone('abcd123456')).toBe(false)
  })

  it('validateStudentId accepts alphanumeric pattern', () => {
    expect(validateStudentId('ABC123')).toBe(true)
    expect(validateStudentId('2024-CS-001')).toBe(true)
    expect(validateStudentId('A')).toBe(false)
    expect(validateStudentId('A'.repeat(25))).toBe(false)
  })
})

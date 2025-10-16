export function validateName(name: string) {
  return name.trim().length > 0
}

export function validateEmail(email: string) {
  return /^[\w.+\-]+@([\w\-]+\.)+[a-zA-Z]{2,}$/.test(email)
}

export function validatePhone(phone: string) {
  return /^\d{10}$/.test(phone)
}

export function validateStudentId(id: string) {
  return /^[A-Za-z0-9\-]{4,20}$/.test(id)
}

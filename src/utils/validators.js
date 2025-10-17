export function validateName(name) {
  return name.trim().length > 0
}

export function validateEmail(email) {
  return /^[\w.+\-]+@([\w\-]+\.)+[a-zA-Z]{2,}$/.test(email)
}

export function validatePhone(phone) {
  return /^\d{10}$/.test(phone)
}

export function validateStudentId(id) {
  return /^[A-Za-z0-9\-]{4,20}$/.test(id)
}

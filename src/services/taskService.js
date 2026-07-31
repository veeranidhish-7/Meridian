function tasksKey(userId) {
  return `meridian_tasks_${userId}`
}

function trashKey(userId) {
  return `meridian_trash_${userId}`
}

function lastActiveDateKey(userId) {
  return `meridian_lastdate_${userId}`
}

export function loadTasks(userId) {
  const raw = localStorage.getItem(tasksKey(userId))
  return raw ? JSON.parse(raw) : []
}

export function saveTasks(userId, tasks) {
  localStorage.setItem(tasksKey(userId), JSON.stringify(tasks))
}

export function loadTrash(userId) {
  const raw = localStorage.getItem(trashKey(userId))
  return raw ? JSON.parse(raw) : []
}

export function saveTrash(userId, trash) {
  localStorage.setItem(trashKey(userId), JSON.stringify(trash))
}

export function getLastActiveDate(userId) {
  return localStorage.getItem(lastActiveDateKey(userId))
}

export function setLastActiveDate(userId, dateStr) {
  localStorage.setItem(lastActiveDateKey(userId), dateStr)
}

function archiveKey(userId) {
  return `meridian_archive_${userId}`
}

export function loadArchive(userId) {
  const raw = localStorage.getItem(archiveKey(userId))
  return raw ? JSON.parse(raw) : {}
}

export function saveArchive(userId, archive) {
  localStorage.setItem(archiveKey(userId), JSON.stringify(archive))
}

export function saveReflection(userId, dateStr, text) {
  const archive = loadArchive(userId)
  if (!archive[dateStr]) return
  archive[dateStr].reflection = text
  saveArchive(userId, archive)
}

function todayReflectionKey(userId) {
  return `meridian_today_reflection_${userId}`
}

export function loadTodayReflection(userId) {
  return localStorage.getItem(todayReflectionKey(userId)) || ""
}

export function saveTodayReflection(userId, text) {
  localStorage.setItem(todayReflectionKey(userId), text)
}
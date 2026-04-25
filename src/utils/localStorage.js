const STORAGE_KEY = 'resume-manager-data'

export const storage = {
  getData() {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : { resumes: [] }
    } catch (e) {
      console.error('读取本地存储失败:', e)
      return { resumes: [] }
    }
  },

  saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (e) {
      console.error('保存到本地存储失败:', e)
    }
  },

  getResumes() {
    return this.getData().resumes || []
  },

  getResumeById(id) {
    const resumes = this.getResumes()
    return resumes.find(r => r.id === id)
  },

  saveResume(resume) {
    const data = this.getData()
    const existingIndex = data.resumes.findIndex(r => r.id === resume.id)
    
    if (existingIndex >= 0) {
      data.resumes[existingIndex] = { ...resume, updatedAt: Date.now() }
    } else {
      data.resumes.push({
        ...resume,
        id: Date.now().toString(),
        createdAt: Date.now(),
        updatedAt: Date.now()
      })
    }
    
    this.saveData(data)
    return this.getData().resumes
  },

  deleteResume(id) {
    const data = this.getData()
    data.resumes = data.resumes.filter(r => r.id !== id)
    this.saveData(data)
    return data.resumes
  }
}

export const createDefaultResume = (name = '我的简历') => {
  return {
    name,
    basicInfo: {
      name: '',
      avatar: '',
      jobTitle: '',
      phone: '',
      email: '',
      city: '',
      summary: ''
    },
    projects: [],
    educations: []
  }
}

export const createDefaultProject = () => {
  return {
    id: Date.now().toString(),
    name: '',
    role: '',
    startDate: '',
    endDate: '',
    description: '',
    technologies: ''
  }
}

export const createDefaultEducation = () => {
  return {
    id: Date.now().toString(),
    school: '',
    major: '',
    degree: '',
    startDate: '',
    endDate: '',
    description: ''
  }
}

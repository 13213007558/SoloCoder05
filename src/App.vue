<template>
  <n-config-provider :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="app-container">
        <header class="app-header">
          <div class="header-content">
            <h1 class="app-title">简历管理器</h1>
            <div class="header-actions">
              <span v-if="currentResume.name" class="current-resume-name">
                正在编辑：{{ currentResume.name }}
              </span>
              <n-input 
                v-if="selectedResumeId"
                v-model:value="resumeNameInput" 
                placeholder="修改简历名称"
                class="resume-name-input"
                @blur="updateResumeName"
                @keyup.enter="updateResumeName"
              />
            </div>
          </div>
        </header>
        
        <main class="main-content">
          <aside class="left-panel">
            <ResumeList 
              :resumes="resumes"
              :selectedId="selectedResumeId"
              @create="createResume"
              @select="selectResume"
              @delete="deleteResume"
            />
            
            <div v-if="selectedResumeId" class="editors-container">
              <BasicInfoEditor 
                :basicInfo="currentResume.basicInfo"
                @update="updateBasicInfo"
              />
              
              <ProjectEditor 
                :projects="currentResume.projects"
                @update="updateProjects"
              />
              
              <EducationEditor 
                :educations="currentResume.educations"
                @update="updateEducations"
              />
            </div>
            
            <div v-else class="no-selection">
              <p>请选择或创建一份简历开始编辑</p>
            </div>
          </aside>
          
          <aside class="right-panel">
            <ResumePreview :resume="currentResume" />
          </aside>
        </main>
      </div>
    </n-message-provider>
  </n-config-provider>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { NConfigProvider, NMessageProvider, NInput } from 'naive-ui'
import ResumeList from './components/ResumeList.vue'
import BasicInfoEditor from './components/BasicInfoEditor.vue'
import ProjectEditor from './components/ProjectEditor.vue'
import EducationEditor from './components/EducationEditor.vue'
import ResumePreview from './components/ResumePreview.vue'
import { storage } from './utils/localStorage'
import { createDefaultResume } from './utils/resumeData'

const themeOverrides = {
  common: {
    primaryColor: '#4a90d9',
    primaryColorHover: '#3a7bc8',
    primaryColorPressed: '#2d6ab8',
  },
  Button: {
    textColor: '#ffffff'
  }
}

const resumes = ref(storage.getResumes())
const selectedResumeId = ref(null)
const resumeNameInput = ref('')

const currentResume = computed(() => {
  if (!selectedResumeId.value) {
    return createDefaultResume('')
  }
  const resume = resumes.value.find(r => r.id === selectedResumeId.value)
  return resume || createDefaultResume('')
})

watch(selectedResumeId, (newId) => {
  if (newId) {
    const resume = resumes.value.find(r => r.id === newId)
    resumeNameInput.value = resume?.name || ''
  } else {
    resumeNameInput.value = ''
  }
})

const saveAllToStorage = () => {
  storage.saveData({ resumes: resumes.value })
}

const createResume = () => {
  const index = resumes.value.length + 1
  const newResume = createDefaultResume(`简历 ${index}`)
  const savedResumes = storage.saveResume(newResume)
  resumes.value = savedResumes
  
  const savedResume = savedResumes.find(r => r.name === newResume.name)
  if (savedResume) {
    selectedResumeId.value = savedResume.id
  }
}

const selectResume = (id) => {
  selectedResumeId.value = id
}

const deleteResume = (id) => {
  const remaining = storage.deleteResume(id)
  resumes.value = remaining
  
  if (selectedResumeId.value === id) {
    selectedResumeId.value = remaining.length > 0 ? remaining[0].id : null
  }
}

const updateResumeName = () => {
  if (!selectedResumeId.value) return
  
  const resume = resumes.value.find(r => r.id === selectedResumeId.value)
  if (resume) {
    resume.name = resumeNameInput.value || '未命名简历'
    saveAllToStorage()
  }
}

const updateBasicInfo = (basicInfo) => {
  if (!selectedResumeId.value) return
  
  const resume = resumes.value.find(r => r.id === selectedResumeId.value)
  if (resume) {
    resume.basicInfo = basicInfo
    saveAllToStorage()
  }
}

const updateProjects = (projects) => {
  if (!selectedResumeId.value) return
  
  const resume = resumes.value.find(r => r.id === selectedResumeId.value)
  if (resume) {
    resume.projects = projects
    saveAllToStorage()
  }
}

const updateEducations = (educations) => {
  if (!selectedResumeId.value) return
  
  const resume = resumes.value.find(r => r.id === selectedResumeId.value)
  if (resume) {
    resume.educations = educations
    saveAllToStorage()
  }
}
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f5f7fa;
}

.app-header {
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1600px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.app-title {
  font-size: 24px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.current-resume-name {
  font-size: 14px;
  color: #666;
}

.resume-name-input {
  width: 200px;
}

.main-content {
  flex: 1;
  display: flex;
  max-width: 1600px;
  margin: 0 auto;
  padding: 20px 24px;
  gap: 20px;
  width: 100%;
}

.left-panel {
  flex: 0 0 520px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  overflow-y: auto;
}

.right-panel {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.editors-container {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.no-selection {
  background: #fff;
  border-radius: 8px;
  padding: 60px 20px;
  text-align: center;
  color: #999;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

@media (max-width: 1200px) {
  .main-content {
    flex-direction: column;
  }
  
  .left-panel {
    flex: none;
    width: 100%;
  }
  
  .right-panel {
    flex: none;
    min-height: 500px;
  }
}
</style>

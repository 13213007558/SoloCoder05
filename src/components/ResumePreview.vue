<template>
  <div class="resume-preview">
    <div class="preview-header">
      <h3 class="section-title">实时预览</h3>
    </div>
    
    <div class="preview-content">
      <div v-if="!resume.name && !hasContent" class="empty-preview">
        <p>请选择或创建一份简历</p>
        <p class="hint">编辑内容后会在这里实时显示</p>
      </div>
      
      <div v-else class="resume-paper">
        <div class="basic-section" v-if="hasBasicInfo">
          <div class="basic-header">
            <div class="name-title">
              <h1 class="name">{{ resume.basicInfo?.name || '未命名' }}</h1>
              <p class="job-title" v-if="resume.basicInfo?.jobTitle">{{ resume.basicInfo.jobTitle }}</p>
            </div>
          </div>
          
          <div class="contact-info" v-if="hasContactInfo">
            <span v-if="resume.basicInfo?.phone" class="contact-item">
              <span class="icon">📞</span> {{ resume.basicInfo.phone }}
            </span>
            <span v-if="resume.basicInfo?.email" class="contact-item">
              <span class="icon">📧</span> {{ resume.basicInfo.email }}
            </span>
            <span v-if="resume.basicInfo?.city" class="contact-item">
              <span class="icon">📍</span> {{ resume.basicInfo.city }}
            </span>
          </div>
          
          <div class="summary" v-if="resume.basicInfo?.summary">
            <h4 class="sub-title">个人简介</h4>
            <p>{{ resume.basicInfo.summary }}</p>
          </div>
        </div>
        
        <div class="section" v-if="hasProjects">
          <h3 class="section-heading">项目经历</h3>
          <div class="projects-list">
            <div 
              v-for="project in resume.projects" 
              :key="project.id" 
              class="project-item"
              v-if="project.name"
            >
              <div class="project-header">
                <div class="project-name">{{ project.name }}</div>
                <div class="project-dates">
                  {{ formatDate(project.startDate) }} - {{ formatDate(project.endDate) || '至今' }}
                </div>
              </div>
              <div class="project-role" v-if="project.role">
                担任角色：{{ project.role }}
              </div>
              <div class="project-tech" v-if="project.technologies">
                技术栈：{{ project.technologies }}
              </div>
              <div class="project-desc" v-if="project.description">
                {{ project.description }}
              </div>
            </div>
          </div>
        </div>
        
        <div class="section" v-if="hasEducations">
          <h3 class="section-heading">教育经历</h3>
          <div class="educations-list">
            <div 
              v-for="education in resume.educations" 
              :key="education.id" 
              class="education-item"
              v-if="education.school"
            >
              <div class="education-header">
                <div class="school-name">{{ education.school }}</div>
                <div class="education-dates">
                  {{ formatDate(education.startDate) }} - {{ formatDate(education.endDate) || '至今' }}
                </div>
              </div>
              <div class="education-detail" v-if="education.major || education.degree">
                <span v-if="education.degree">{{ education.degree }}</span>
                <span v-if="education.major"> · {{ education.major }}</span>
              </div>
              <div class="education-desc" v-if="education.description">
                {{ education.description }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  resume: {
    type: Object,
    default: () => ({})
  }
})

const hasContent = computed(() => {
  const r = props.resume
  return (
    r.basicInfo?.name ||
    r.basicInfo?.jobTitle ||
    r.basicInfo?.phone ||
    r.basicInfo?.email ||
    r.basicInfo?.city ||
    r.basicInfo?.summary ||
    (r.projects && r.projects.some(p => p.name)) ||
    (r.educations && r.educations.some(e => e.school))
  )
})

const hasBasicInfo = computed(() => {
  const info = props.resume.basicInfo
  return info && (info.name || info.jobTitle || info.phone || info.email || info.city || info.summary)
})

const hasContactInfo = computed(() => {
  const info = props.resume.basicInfo
  return info && (info.phone || info.email || info.city)
})

const hasProjects = computed(() => {
  return props.resume.projects && props.resume.projects.some(p => p.name)
})

const hasEducations = computed(() => {
  return props.resume.educations && props.resume.educations.some(e => e.school)
})

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  return dateStr.replace('-', '年') + '月'
}
</script>

<style scoped>
.resume-preview {
  background: #fff;
  border-radius: 8px;
  height: 100%;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.preview-header {
  padding: 20px 20px 0;
  flex-shrink: 0;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
  padding-bottom: 10px;
  border-bottom: 2px solid #4a90d9;
}

.preview-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.empty-preview {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 200px;
  color: #999;
  text-align: center;
}

.empty-preview .hint {
  font-size: 13px;
  margin-top: 8px;
}

.resume-paper {
  background: #fff;
  padding: 30px;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  min-height: 400px;
}

.basic-section {
  padding-bottom: 24px;
  border-bottom: 1px solid #e5e7eb;
}

.basic-header {
  margin-bottom: 16px;
}

.name-title {
  text-align: left;
}

.name {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 8px 0;
}

.job-title {
  font-size: 16px;
  color: #4a90d9;
  margin: 0;
  font-weight: 500;
}

.contact-info {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 16px;
  font-size: 14px;
  color: #555;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.icon {
  font-size: 14px;
}

.summary {
  margin-top: 16px;
}

.sub-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.summary p {
  font-size: 14px;
  line-height: 1.6;
  color: #555;
  margin: 0;
}

.section {
  margin-top: 24px;
}

.section-heading {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 16px 0;
  padding-bottom: 8px;
  border-bottom: 1px solid #e5e7eb;
}

.projects-list,
.educations-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.project-item,
.education-item {
  page-break-inside: avoid;
}

.project-header,
.education-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 6px;
}

.project-name,
.school-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.project-dates,
.education-dates {
  font-size: 13px;
  color: #888;
  white-space: nowrap;
}

.project-role {
  font-size: 14px;
  color: #4a90d9;
  margin-bottom: 4px;
}

.project-tech {
  font-size: 13px;
  color: #666;
  margin-bottom: 8px;
}

.education-detail {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.project-desc,
.education-desc {
  font-size: 14px;
  line-height: 1.6;
  color: #555;
  white-space: pre-wrap;
}
</style>

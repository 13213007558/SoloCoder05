<template>
  <div class="projects-editor">
    <div class="section-header">
      <h3 class="section-title">项目经历</h3>
      <n-button type="primary" @click="addProject">
        <template #icon>
          <n-icon><AddOutline /></n-icon>
        </template>
        添加项目
      </n-button>
    </div>
    
    <div v-if="localProjects.length === 0" class="empty-state">
      <p>还没有项目经历，点击上方按钮添加</p>
    </div>
    
    <div v-else class="projects-list">
      <div 
        v-for="(project, index) in localProjects" 
        :key="project.id" 
        class="project-item"
      >
        <div class="project-header">
          <div class="project-title">
            <n-input 
              v-model:value="project.name" 
              placeholder="项目名称"
              class="project-name-input"
              @update:value="handleUpdate"
            />
            <n-tag v-if="project.name" type="info" size="small">{{ project.role || '未填写角色' }}</n-tag>
          </div>
          <n-button size="small" type="error" ghost @click="deleteProject(index)">删除</n-button>
        </div>
        
        <div class="project-content">
          <div class="form-row">
            <div class="form-item">
              <label>担任角色</label>
              <n-input 
                v-model:value="project.role" 
                placeholder="如：前端开发工程师"
                @update:value="handleUpdate"
              />
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-item">
              <label>开始时间</label>
              <n-date-picker
                v-model:formatted-value="project.startDate"
                type="month"
                placeholder="选择开始时间"
                clearable
                @update:formatted-value="handleUpdate"
              />
            </div>
            <div class="form-item">
              <label>结束时间</label>
              <n-date-picker
                v-model:formatted-value="project.endDate"
                type="month"
                placeholder="选择结束时间"
                clearable
                @update:formatted-value="handleUpdate"
              />
            </div>
          </div>
          
          <div class="form-item">
            <label>使用技术</label>
            <n-input 
              v-model:value="project.technologies" 
              placeholder="如：Vue3, TypeScript, Element Plus"
              @update:value="handleUpdate"
            />
          </div>
          
          <div class="form-item">
            <label>项目描述</label>
            <n-input 
              v-model:value="project.description" 
              placeholder="描述项目的目标、你的职责和成果..."
              type="textarea"
              :autosize="{ minRows: 2, maxRows: 5 }"
              @update:value="handleUpdate"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { NButton, NIcon, NInput, NTag, NDatePicker } from 'naive-ui'
import { Add as AddOutline } from '@vicons/ionicons5'
import { createDefaultProject } from '../utils/resumeData'

const props = defineProps({
  projects: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update'])

const localProjects = ref(props.projects.map(p => ({ ...p })))

watch(() => props.projects, (newVal) => {
  localProjects.value = newVal.map(p => ({ ...p }))
}, { deep: true })

const addProject = () => {
  localProjects.value.push(createDefaultProject())
  handleUpdate()
}

const deleteProject = (index) => {
  localProjects.value.splice(index, 1)
  handleUpdate()
}

const handleUpdate = () => {
  emit('update', localProjects.value.map(p => ({ ...p })))
}
</script>

<style scoped>
.projects-editor {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #4a90d9;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #999;
  font-size: 14px;
}

.projects-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.project-item {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #f8fafc;
  border-bottom: 1px solid #e5e7eb;
}

.project-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.project-name-input {
  width: 200px;
}

.project-content {
  padding: 16px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}

.form-item:last-child {
  margin-bottom: 0;
}

.form-item label {
  font-size: 14px;
  font-weight: 500;
  color: #555;
}
</style>

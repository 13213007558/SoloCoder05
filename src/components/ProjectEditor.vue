<template>
  <div class="projects-editor">
    <div class="section-header">
      <h3 class="section-title">项目经历</h3>
      <button class="add-btn" @click="addProject">
        <span class="plus-icon">+</span> 添加项目
      </button>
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
            <input 
              type="text" 
              v-model="project.name" 
              placeholder="项目名称"
              class="project-name-input"
              @input="handleUpdate"
            />
            <span v-if="project.name" class="project-role">{{ project.role }}</span>
          </div>
          <button class="delete-btn" @click="deleteProject(index)">删除</button>
        </div>
        
        <div class="project-content">
          <div class="form-row">
            <div class="form-item">
              <label>担任角色</label>
              <input 
                type="text" 
                v-model="project.role" 
                placeholder="如：前端开发工程师"
                @input="handleUpdate"
              />
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-item">
              <label>开始时间</label>
              <input 
                type="month" 
                v-model="project.startDate"
                @input="handleUpdate"
              />
            </div>
            <div class="form-item">
              <label>结束时间</label>
              <input 
                type="month" 
                v-model="project.endDate"
                @input="handleUpdate"
              />
            </div>
          </div>
          
          <div class="form-item">
            <label>使用技术</label>
            <input 
              type="text" 
              v-model="project.technologies" 
              placeholder="如：Vue3, TypeScript, Element Plus"
              @input="handleUpdate"
            />
          </div>
          
          <div class="form-item">
            <label>项目描述</label>
            <textarea 
              v-model="project.description" 
              placeholder="描述项目的目标、你的职责和成果..."
              rows="3"
              @input="handleUpdate"
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { createDefaultProject } from '../utils/resumeData'

const props = defineProps({
  projects: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update'])

const localProjects = ref([...props.projects])

watch(() => props.projects, (newVal) => {
  localProjects.value = [...newVal]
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
  emit('update', [...localProjects.value])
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

.add-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  background: #4a90d9;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.add-btn:hover {
  background: #3a7bc8;
}

.plus-icon {
  font-size: 18px;
  font-weight: 600;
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
  font-size: 16px;
  font-weight: 600;
  color: #333;
  background: transparent;
  border: none;
  padding: 0;
  outline: none;
  width: 200px;
}

.project-name-input::placeholder {
  color: #aaa;
}

.project-role {
  font-size: 14px;
  color: #666;
  background: #e8f4fd;
  padding: 2px 8px;
  border-radius: 4px;
}

.delete-btn {
  padding: 4px 12px;
  background: transparent;
  color: #e53e3e;
  border: 1px solid #e53e3e;
  border-radius: 4px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.delete-btn:hover {
  background: #e53e3e;
  color: #fff;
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

.form-item input,
.form-item textarea {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-item input:focus,
.form-item textarea:focus {
  outline: none;
  border-color: #4a90d9;
  box-shadow: 0 0 0 3px rgba(74, 144, 217, 0.1);
}

.form-item input::placeholder,
.form-item textarea::placeholder {
  color: #aaa;
}

.form-item textarea {
  resize: vertical;
  min-height: 80px;
}
</style>

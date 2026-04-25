<template>
  <div class="educations-editor">
    <div class="section-header">
      <h3 class="section-title">教育经历</h3>
      <n-button type="primary" @click="handleAdd">
        <template #icon>
          <n-icon><AddOutline /></n-icon>
        </template>
        添加教育经历
      </n-button>
    </div>
    
    <div v-if="localEducations.length === 0" class="empty-state">
      <p>还没有教育经历，点击上方按钮添加</p>
    </div>
    
    <div v-else class="educations-list">
      <div 
        v-for="education in localEducations" 
        :key="education.id" 
        class="education-item"
      >
        <div class="education-header">
          <div class="education-title">
            <n-input 
              v-model:value="education.school" 
              placeholder="学校名称"
              class="school-input"
            />
            <n-tag v-if="education.degree" type="info" size="small">{{ education.degree }}</n-tag>
          </div>
          <n-button size="small" type="error" ghost @click="handleDelete(education.id)">删除</n-button>
        </div>
        
        <div class="education-content">
          <div class="form-row">
            <div class="form-item">
              <label>专业</label>
              <n-input 
                v-model:value="education.major" 
                placeholder="请输入专业名称"
              />
            </div>
            <div class="form-item">
              <label>学历</label>
              <n-select
                v-model:value="education.degree"
                :options="degreeOptions"
                placeholder="请选择学历"
                clearable
              />
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-item">
              <label>开始时间</label>
              <n-date-picker
                v-model:value="education.startTimestamp"
                type="month"
                placeholder="选择开始时间"
                clearable
                @update:value="handleFieldUpdate"
              />
            </div>
            <div class="form-item">
              <label>结束时间</label>
              <n-date-picker
                v-model:value="education.endTimestamp"
                type="month"
                placeholder="选择结束时间"
                clearable
                @update:value="handleFieldUpdate"
              />
            </div>
          </div>
          
          <div class="form-item">
            <label>在校经历/成绩说明</label>
            <n-input 
              v-model:value="education.description" 
              placeholder="可以描述在校期间的成绩、荣誉、活动等..."
              type="textarea"
              :autosize="{ minRows: 2, maxRows: 5 }"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { NButton, NIcon, NInput, NTag, NSelect, NDatePicker } from 'naive-ui'
import { Add as AddOutline } from '@vicons/ionicons5'
import { createDefaultEducation } from '../utils/resumeData'

const degreeOptions = [
  { label: '大专', value: '大专' },
  { label: '本科', value: '本科' },
  { label: '硕士', value: '硕士' },
  { label: '博士', value: '博士' }
]

const props = defineProps({
  educations: {
    type: Array,
    default: () => []
  },
  resumeId: {
    type: String,
    default: null
  }
})

const emit = defineEmits(['add', 'update', 'delete'])

const localEducations = ref([])

const syncFromProps = () => {
  localEducations.value = props.educations.map(e => ({
    id: e.id,
    school: e.school || '',
    major: e.major || '',
    degree: e.degree || '',
    startDate: e.startDate || '',
    endDate: e.endDate || '',
    startTimestamp: e.startDate ? new Date(e.startDate + '-01').getTime() : null,
    endTimestamp: e.endDate ? new Date(e.endDate + '-01').getTime() : null,
    description: e.description || ''
  }))
}

watch(() => props.educations, () => {
  syncFromProps()
}, { immediate: true, deep: true })

const formatTimestamp = (ts) => {
  if (!ts) return ''
  const d = new Date(ts)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

const handleAdd = () => {
  const newEducation = createDefaultEducation()
  localEducations.value.push(newEducation)
  emit('add', newEducation)
}

const handleDelete = (educationId) => {
  const index = localEducations.value.findIndex(e => e.id === educationId)
  if (index > -1) {
    localEducations.value.splice(index, 1)
    emit('delete', educationId)
  }
}

const handleFieldUpdate = () => {
  const educationsData = localEducations.value.map(e => ({
    id: e.id,
    school: e.school,
    major: e.major,
    degree: e.degree,
    startDate: formatTimestamp(e.startTimestamp),
    endDate: formatTimestamp(e.endTimestamp),
    description: e.description
  }))
  emit('update', educationsData)
}
</script>

<style scoped>
.educations-editor {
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

.educations-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.education-item {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
}

.education-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #f8fafc;
  border-bottom: 1px solid #e5e7eb;
}

.education-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.school-input {
  width: 200px;
}

.education-content {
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

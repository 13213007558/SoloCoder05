<template>
  <div class="educations-editor">
    <div class="section-header">
      <h3 class="section-title">教育经历</h3>
      <button class="add-btn" @click="addEducation">
        <span class="plus-icon">+</span> 添加教育经历
      </button>
    </div>
    
    <div v-if="localEducations.length === 0" class="empty-state">
      <p>还没有教育经历，点击上方按钮添加</p>
    </div>
    
    <div v-else class="educations-list">
      <div 
        v-for="(education, index) in localEducations" 
        :key="education.id" 
        class="education-item"
      >
        <div class="education-header">
          <div class="education-title">
            <input 
              type="text" 
              v-model="education.school" 
              placeholder="学校名称"
              class="school-input"
              @input="handleUpdate"
            />
            <span v-if="education.degree" class="education-degree">{{ education.degree }}</span>
          </div>
          <button class="delete-btn" @click="deleteEducation(index)">删除</button>
        </div>
        
        <div class="education-content">
          <div class="form-row">
            <div class="form-item">
              <label>专业</label>
              <input 
                type="text" 
                v-model="education.major" 
                placeholder="请输入专业名称"
                @input="handleUpdate"
              />
            </div>
            <div class="form-item">
              <label>学历</label>
              <select v-model="education.degree" @change="handleUpdate">
                <option value="">请选择</option>
                <option value="大专">大专</option>
                <option value="本科">本科</option>
                <option value="硕士">硕士</option>
                <option value="博士">博士</option>
              </select>
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-item">
              <label>开始时间</label>
              <input 
                type="month" 
                v-model="education.startDate"
                @input="handleUpdate"
              />
            </div>
            <div class="form-item">
              <label>结束时间</label>
              <input 
                type="month" 
                v-model="education.endDate"
                @input="handleUpdate"
              />
            </div>
          </div>
          
          <div class="form-item">
            <label>在校经历/成绩说明</label>
            <textarea 
              v-model="education.description" 
              placeholder="可以描述在校期间的成绩、荣誉、活动等..."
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
import { createDefaultEducation } from '../utils/resumeData'

const props = defineProps({
  educations: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update'])

const localEducations = ref([...props.educations])

watch(() => props.educations, (newVal) => {
  localEducations.value = [...newVal]
}, { deep: true })

const addEducation = () => {
  localEducations.value.push(createDefaultEducation())
  handleUpdate()
}

const deleteEducation = (index) => {
  localEducations.value.splice(index, 1)
  handleUpdate()
}

const handleUpdate = () => {
  emit('update', [...localEducations.value])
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
  font-size: 16px;
  font-weight: 600;
  color: #333;
  background: transparent;
  border: none;
  padding: 0;
  outline: none;
  width: 200px;
}

.school-input::placeholder {
  color: #aaa;
}

.education-degree {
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

.form-item input,
.form-item select,
.form-item textarea {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s, box-shadow 0.2s;
  background: #fff;
}

.form-item select {
  cursor: pointer;
}

.form-item input:focus,
.form-item select:focus,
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

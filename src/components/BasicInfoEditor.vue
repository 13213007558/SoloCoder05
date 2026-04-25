<template>
  <div class="basic-info-editor">
    <h3 class="section-title">基本信息</h3>
    
    <div class="form-grid">
      <div class="form-item">
        <label>姓名</label>
        <input 
          type="text" 
          v-model="localInfo.name" 
          placeholder="请输入姓名"
          @input="handleUpdate"
        />
      </div>
      
      <div class="form-item">
        <label>职位</label>
        <input 
          type="text" 
          v-model="localInfo.jobTitle" 
          placeholder="请输入期望职位"
          @input="handleUpdate"
        />
      </div>
      
      <div class="form-item">
        <label>电话</label>
        <input 
          type="tel" 
          v-model="localInfo.phone" 
          placeholder="请输入联系电话"
          @input="handleUpdate"
        />
      </div>
      
      <div class="form-item">
        <label>邮箱</label>
        <input 
          type="email" 
          v-model="localInfo.email" 
          placeholder="请输入电子邮箱"
          @input="handleUpdate"
        />
      </div>
      
      <div class="form-item">
        <label>所在城市</label>
        <input 
          type="text" 
          v-model="localInfo.city" 
          placeholder="请输入所在城市"
          @input="handleUpdate"
        />
      </div>
    </div>
    
    <div class="form-item full-width">
      <label>个人简介</label>
      <textarea 
        v-model="localInfo.summary" 
        placeholder="简要介绍自己的专业背景和优势..."
        rows="4"
        @input="handleUpdate"
      ></textarea>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  basicInfo: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update'])

const localInfo = ref({ ...props.basicInfo })

watch(() => props.basicInfo, (newVal) => {
  localInfo.value = { ...newVal }
}, { deep: true })

const handleUpdate = () => {
  emit('update', { ...localInfo.value })
}
</script>

<style scoped>
.basic-info-editor {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #4a90d9;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-item.full-width {
  grid-column: 1 / -1;
}

.form-item label {
  font-size: 14px;
  font-weight: 500;
  color: #555;
}

.form-item input,
.form-item textarea {
  padding: 10px 12px;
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
  min-height: 100px;
}
</style>

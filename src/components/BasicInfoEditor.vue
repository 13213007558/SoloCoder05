<template>
  <div class="basic-info-editor">
    <h3 class="section-title">基本信息</h3>
    
    <div class="form-grid">
      <div class="form-item">
        <label>姓名</label>
        <n-input 
          v-model:value="localInfo.name" 
          placeholder="请输入姓名"
          @input="handleUpdate"
        />
      </div>
      
      <div class="form-item">
        <label>职位</label>
        <n-input 
          v-model:value="localInfo.jobTitle" 
          placeholder="请输入期望职位"
          @input="handleUpdate"
        />
      </div>
      
      <div class="form-item">
        <label>电话</label>
        <n-input 
          v-model:value="localInfo.phone" 
          placeholder="请输入联系电话"
          @input="handleUpdate"
        />
      </div>
      
      <div class="form-item">
        <label>邮箱</label>
        <n-input 
          v-model:value="localInfo.email" 
          placeholder="请输入电子邮箱"
          @input="handleUpdate"
        />
      </div>
      
      <div class="form-item">
        <label>所在城市</label>
        <n-select
          v-model:value="localInfo.city"
          :options="cityList"
          placeholder="请选择所在城市"
          filterable
          clearable
          @update:value="handleUpdate"
        />
      </div>
    </div>
    
    <div class="form-item full-width">
      <label>个人简介</label>
      <n-input 
        v-model:value="localInfo.summary" 
        placeholder="简要介绍自己的专业背景和优势..."
        type="textarea"
        :autosize="{ minRows: 3, maxRows: 6 }"
        @input="handleUpdate"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { NInput, NSelect } from 'naive-ui'
import { cityList } from '../utils/cityData'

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
</style>

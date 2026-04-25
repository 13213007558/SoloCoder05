<template>
  <div class="resume-list">
    <div class="list-header">
      <h3 class="section-title">我的简历</h3>
      <n-button type="primary" @click="createNewResume">
        <template #icon>
          <n-icon><AddOutline /></n-icon>
        </template>
        新建简历
      </n-button>
    </div>
    
    <div v-if="resumes.length === 0" class="empty-state">
      <p>还没有简历，点击上方按钮创建</p>
    </div>
    
    <div v-else class="list-container">
      <div 
        v-for="resume in resumes" 
        :key="resume.id" 
        class="resume-item"
        :class="{ active: selectedId === resume.id }"
        @click="selectResume(resume.id)"
      >
        <div class="resume-info">
          <div class="resume-name">{{ resume.name || '未命名简历' }}</div>
          <div class="resume-detail">
            <span v-if="resume.basicInfo?.name">{{ resume.basicInfo.name }}</span>
            <span v-if="resume.basicInfo?.jobTitle" class="job-title">{{ resume.basicInfo.jobTitle }}</span>
          </div>
        </div>
        <n-button size="small" type="error" ghost @click.stop="confirmDelete(resume)">
          删除
        </n-button>
      </div>
    </div>

    <n-modal v-model:show="showDeleteModal" preset="confirm" 
      :positive-button-props="{ type: 'error' }"
      positive-text="确认删除"
      negative-text="取消"
      @positive-click="handleDelete"
      @negative-click="showDeleteModal = false"
    >
      <template #header>
        <div>确认删除</div>
      </template>
      <template #default>
        <div style="text-align: center; padding: 20px 0;">
          <n-icon size="48" color="#e53e3e">
            <WarningOutline />
          </n-icon>
          <p style="margin-top: 16px; font-size: 16px;">
            确定要删除「{{ resumeToDelete?.name || '此简历' }}」吗？
          </p>
          <p style="color: #999; margin-top: 8px;">此操作不可撤销</p>
        </div>
      </template>
    </n-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { NButton, NIcon, NModal, useMessage } from 'naive-ui'
import { Add as AddOutline, Warning as WarningOutline } from '@vicons/ionicons5'

const props = defineProps({
  resumes: {
    type: Array,
    default: () => []
  },
  selectedId: {
    type: String,
    default: null
  }
})

const emit = defineEmits(['create', 'select', 'delete'])

const message = useMessage()
const showDeleteModal = ref(false)
const resumeToDelete = ref(null)

const createNewResume = () => {
  emit('create')
}

const selectResume = (id) => {
  emit('select', id)
}

const confirmDelete = (resume) => {
  resumeToDelete.value = resume
  showDeleteModal.value = true
}

const handleDelete = () => {
  if (resumeToDelete.value) {
    emit('delete', resumeToDelete.value.id)
    message.success('简历已删除')
  }
  showDeleteModal.value = false
  resumeToDelete.value = null
}
</script>

<style scoped>
.resume-list {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.list-header {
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
  padding: 30px 20px;
  color: #999;
  font-size: 14px;
}

.list-container {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.resume-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.resume-item:hover {
  border-color: #4a90d9;
  background: #f8fafc;
}

.resume-item.active {
  border-color: #4a90d9;
  background: #e8f4fd;
  box-shadow: 0 0 0 2px rgba(74, 144, 217, 0.1);
}

.resume-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.resume-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.resume-detail {
  display: flex;
  gap: 8px;
  font-size: 13px;
  color: #666;
}

.job-title {
  color: #4a90d9;
}
</style>

<template>
  <div class="resume-list">
    <div class="list-header">
      <h3 class="section-title">我的简历</h3>
      <button class="add-btn" @click="createNewResume">
        <span class="plus-icon">+</span> 新建简历
      </button>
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
        <button 
          class="delete-btn" 
          @click.stop="deleteResumeItem(resume.id)"
          title="删除简历"
        >
          删除
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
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

const createNewResume = () => {
  emit('create')
}

const selectResume = (id) => {
  emit('select', id)
}

const deleteResumeItem = (id) => {
  if (confirm('确定要删除这份简历吗？此操作不可撤销。')) {
    emit('delete', id)
  }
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

.delete-btn {
  padding: 4px 10px;
  background: transparent;
  color: #e53e3e;
  border: 1px solid #e53e3e;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.delete-btn:hover {
  background: #e53e3e;
  color: #fff;
}
</style>

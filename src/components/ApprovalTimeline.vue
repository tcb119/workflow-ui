<template>
  <div class="timeline">
    <div
      v-for="(item, index) in items"
      :key="item.id || index"
      class="timeline-item"
    >
      <div class="timeline-left">
        <div class="dot"></div>
        <div
          v-if="index !== items.length - 1"
          class="line"
        ></div>
      </div>

      <div class="timeline-right">
        <div class="card">
          <div class="top-row">
            <strong class="action">{{ item.action }}</strong>
            <span class="time">{{ item.createdAt }}</span>
          </div>

          <div class="state-row">
            <span class="from">{{ item.fromState }}</span>
            <span class="arrow">→</span>
            <span class="to">{{ item.toState }}</span>
          </div>

          <div class="meta-row">
            <span>Actor: {{ item.actorUserName || item.actorUserId }}</span>
            <span>Role: {{ item.actorRole }}</span>
          </div>

          <div
            v-if="item.comment"
            class="comment"
          >
            {{ item.comment }}
          </div>

          <div
            v-if="item.requestId"
            class="request-id"
          >
            Request ID: {{ item.requestId }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ApprovalTimeline",
  props: {
    items: {
      type: Array,
      default() {
        return [];
      },
    },
  },
};
</script>

<style scoped>
.timeline {
  margin-top: 20px;
}

.timeline-item {
  display: flex;
  align-items: stretch;
  min-height: 100px;
}

.timeline-left {
  width: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #1976d2;
  margin-top: 8px;
}

.line {
  width: 2px;
  flex: 1;
  background: #d0d7de;
  margin-top: 4px;
}

.timeline-right {
  flex: 1;
  padding-bottom: 16px;
}

.card {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 14px;
  background: #fff;
}

.top-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.action {
  color: #1976d2;
}

.time {
  color: #666;
  font-size: 13px;
}

.state-row {
  margin-bottom: 8px;
  font-size: 15px;
}

.from,
.to {
  font-weight: bold;
}

.arrow {
  margin: 0 8px;
  color: #666;
}

.meta-row {
  display: flex;
  gap: 16px;
  margin-bottom: 8px;
  color: #444;
  font-size: 14px;
}

.comment {
  margin-top: 8px;
  padding: 10px;
  background: #f7f7f7;
  border-radius: 6px;
}

.request-id {
  margin-top: 8px;
  color: #666;
  font-size: 13px;
}
</style>
<script setup>
import { onBeforeMount, ref } from 'vue';
import myAxios from '../../api/myAxios';
import { useRoute } from 'vue-router';
import { dateFormatToYYYYMMDDHHmm } from '../../utils/dateFormatter';
import loadFailedImg from '../../assets/common/load-failed.png';

// useRoute()  : 현재 활성화된 라우터 정보를 가져올때 사용
// useRouter() : 페이지 이동과 같은 네비게이션을 제어할때 사용
const route = useRoute();

/**
 * @typedef {Object} Post
 * @property {number} id
 * @property {string} author
 * @property {string} profile
 */

/** @type {import('vue').Ref<Post | null>} */

const post  = ref(null);    // 객체를 초기화(오브젝트)

const handleLoadImageError = (e) => {
  e.target.onerror = null;        // 대체 이미지도 실패할 경우 무한루프 방지 처리
  e.target.src = loadFailedImg;   // 대체 이미지 삽입
}

// -----------------------
// 라이프 사이클 훅스
// -----------------------
onBeforeMount( async ()=>{
  try{
    const id = route.params.id;
    const response = await myAxios.get(`/api/posts/${id}`);
    post.value = response.data.payload;
  }catch(error){
    console.error(error);
  }
});
// Component를 생성할때의 흐름(코드)
// 1. 해당 컴포넌트의 script를 먼저 읽고 준비한다.
// 2. mount를 하기 위한 template를 먼저 읽고 mount할 준비를 한다.
// 2-1. onBeforeMount() 라이프 사이클 훅이 있다면, 해당 훅을 실행(없으면 그냥 통과)
// 3. 해당 template을 mount한다.
// 4. css는 template과 같이 실행

</script>

<template>
  <main class="page">    
    <article v-if="post" class="post-detail">
      <div class="post-image">
        <img :src="post.image || loadFailedImg" alt="게시글 이미지" @error="handleLoadImageError">
      </div>     
      <div class="post-body">
        <div class="post-meta">
          <div class="author-box">
            <img :src="post.author.profile" alt="" class="avatar">
            <div>
              <span class="post-author">{{post.author.nickname}}</span>
              <span class="post-date">{{dateFormatToYYYYMMDDHHmm(post.createAt)}}</span>
            </div>
          </div>

          <div class="post-actions">
            <div class="like">
              <button class="btn btn-icon">
                <span class="icon" :class="post.liked ? 'icon-heart' : 'icon-heart-outline'"></span>
              </button>
              <span>{{post.likeCount}}</span>
            </div>  
            <!-- TODO: 로그인 구현후 유저의 권한에 따라 출력 여부 수정 작업 진행할 것 -->
            <button class="btn btn-icon">
              <span class="icon icon-trash"></span>
            </button>
          </div>
        </div>
        <p class="post-content">{{post.content}}</p>
        <!-- TODO: 코멘트 추가후 구현하기 -->
      </div>
    </article>      
  </main>
</template>

<style scoped>
.post-detail {
  display: grid;
  gap: var(--space-4);
}
.post-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.post-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}
.post-author {
  font-weight: 700;
  margin-right: var(--space-2);
}
.post-date {
  font-size: var(--font-size-small);
  color: var(--color-text-sub);
}
.post-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.post-content {
  margin: 0;
  white-space: pre-wrap;
}
.like {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-weight: 700;
}
.like-on {
  color: var(--color-accent);
}
.author-box {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

/* 화면 폭 768px 이상 */
@media (min-width: 768px) {
  .post-detail {
    grid-template-columns: 1fr 1fr;
    align-items: start;
    gap: var(--space-5);
  }
}
</style>

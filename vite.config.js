import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,         // 개발 내장서버 포트 고정
    strictPort: true ,  // 포트가 이미 사용중이면 다른 포트로 실행하지 않고, 오류 발생
    proxy: {
      // proxy를 설정할 경우 axios처리에서 backend의 origin을 명백하게 설정하면 안된다 
      // proxy가 동작할려면 브라우저가 현재 열린 프론트엔드 개발 서버로 요청을 보내야 해당 모듈을 가로채서 동작
      // url의 path부분이 '/api'로 시작하는 요청에 대해서 프록시 서버를 거쳐서 요청을 보냄
      '/api': {
        target: 'http://localhost:8080',  // Request를 보낼 대상 서버 Origion
        changeOrigin: true,               // Request Header Host 속성의 값을 'target'으로 변경
        secure: false,                    // SSL인증서 검증 무시 : https://
      }    
    }
  }
})

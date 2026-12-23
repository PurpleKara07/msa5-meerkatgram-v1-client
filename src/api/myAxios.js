import axios from "axios";
import { useAuthStore } from '../store/useAuthStore';

const myAxios = axios.create({
  // axios호출시 url 가장 앞에 내가 설정한 값을 접두사로 붙임
  baseURL: import.meta.env.VITE_API_SERVER_URL,
  // header 셋팅
  headers: {
    'Content-Type': 'application/json',
  },
  // 크로스 도메인(서로 다른 도메인)에 요청을 보낼때 : (CORS) -> 브라우저-서버간의 통신에만 적용
  // Credential 정보를 담아 보낼지 결정
  // Credential 정보 : Cookie, Header, Authorization 등
  withCredentials : true,
});

// Request Interceptor
// config : Requset 요청할때 모든 정보를 가지고 있음
myAxios.interceptors.request.use((config) => {
  const authStore  = useAuthStore();
  // TODO: 엑세스 토큰이 만료될시, API 서버로의 요청이 모두 401에러가 발생
  // - 새로고침으로 해결은 되나 유저에 편의성을 위해 처리 추가 필요

  // 엑세스 토큰이 있으면 Head의 Authorization에 Bearer 토큰을 셋팅
  if(authStore.accessToken){
    config.headers.Authorization = `Bearer ${authStore.accessToken}`;
  }

  return config;
});

export default myAxios;

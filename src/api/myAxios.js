import axios from "axios";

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

// TODO: 인터셉터 처리 22일에 진행
export default myAxios;

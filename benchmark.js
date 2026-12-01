import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 50,          // Giả lập 50 người dùng truy cập cùng lúc
  duration: '15s', 
};

export default function () {

  // LẦN 1 (TEST CÓ CACHE): Dùng đường dẫn này
  //const url = 'http://localhost:3000/api/products?page=1&limit=10';

  //---------------------

  // LẦN 2 (TEST KHÔNG CACHE)
   const url = 'http://localhost:3000/api/products?page=1&limit=10&cache=off';
  

  const res = http.get(url);

  check(res, {
    'status is 200': (r) => r.status === 200,
  });
}
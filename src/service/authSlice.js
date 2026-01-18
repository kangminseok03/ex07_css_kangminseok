import { createAsyncThunk } from "@reduxjs/toolkit";

let data_set = [
  { id: "aaa", pwd: "aaa", name: "홍길동", addr: "산골짜기" },
  { id: "bbb", pwd: "bbb", name: "김개똥", addr: "개똥별" },
  { id: "ccc", pwd: "ccc", name: "고길동", addr: "마포구" },
];

export const loginThunk = createAsyncThunk(
  "auth/loginThunk",
  async ({ id, pwd }) => {
    const member = data_set.find(d => d.id === id);
    let result = 1;
    if (member && member.pwd === pwd) result = 0;
    return { result, id };
  }
);
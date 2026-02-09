import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'https://dev.codeleap.co.uk/careers/'; // Diye gaye endpoint ka base URL

// 1. Fetch Posts (Read)
export const fetchPosts = createAsyncThunk('posts/fetchPosts', async () => {
  const response = await axios.get(API_URL);
  return response.data.results; // API 'results' array bhejti hai
});

// 2. Add Post (Create)
export const createPost = createAsyncThunk('posts/createPost', async (post: { username: string; title: string; content: string }) => {
  const response = await axios.post(API_URL, post);
  return response.data;
});

// 3. Update Post (Update)
export const updatePostApi = createAsyncThunk('posts/updatePost', async ({ id, title, content }: { id: number; title: string; content: string }) => {
  const response = await axios.patch(`${API_URL}${id}/`, { title, content });
  return response.data;
});

// 4. Delete Post (Delete)
export const deletePostApi = createAsyncThunk('posts/deletePost', async (id: number) => {
  await axios.delete(`${API_URL}${id}/`);
  return id;
});

interface PostState {
  items: any[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const postSlice = createSlice({
  name: 'posts',
  initialState: { items: [], status: 'idle' } as PostState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'succeeded';
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updatePostApi.fulfilled, (state, action) => {
        const index = state.items.findIndex(p => p.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deletePostApi.fulfilled, (state, action) => {
        state.items = state.items.filter(p => p.id !== action.payload);
      });
  },
});

export default postSlice.reducer;
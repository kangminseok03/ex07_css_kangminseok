export const pending = (state) => {
  state.loading = true;
  state.error = null;
};

export const fulfilled = (state) => {
  state.loading = false;
};

export const rejected = (state, action) => {
  state.loading = false;
  state.error = action.error.message;
};
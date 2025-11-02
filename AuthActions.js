export const loginStart = () => ({
  type: 'AUTH_START'
});

export const loginSuccess = (data) => ({
  type: 'AUTH_SUCCESS',
  data
});

export const loginFailure = (error) => ({
  type: 'AUTH_FAIL',
  error
});

export const logout = () => ({
  type: 'LOG_OUT'
});

export const updateUser = (data) => ({
  type: 'UPDATING_SUCCESS',
  data
});

export const followUser = (userId) => ({
  type: 'FOLLOW_USER',
  data: userId
});

export const unfollowUser = (userId) => ({
  type: 'UNFOLLOW_USER',
  data: userId
});

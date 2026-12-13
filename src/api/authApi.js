// authApi.js - simulated login request (no real authentication)
const DEMO_USERNAME = '230408029@st.biruni.edu.tr'
const DEMO_PASSWORD = 'demo123456'

export function login(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username.trim().toLowerCase() === DEMO_USERNAME && password === DEMO_PASSWORD) {
        resolve({ username: DEMO_USERNAME })
      } else {
        reject(new Error('Invalid credentials'))
      }
    }, 500)
  })
}

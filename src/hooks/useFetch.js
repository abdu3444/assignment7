import { useEffect, useReducer } from 'react'

const initialState = { loading: true, error: null, data: null }

function fetchReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { loading: true, error: null, data: null }
    case 'FETCH_SUCCESS':
      return { loading: false, error: null, data: action.payload }
    case 'FETCH_ERROR':
      return { loading: false, error: action.payload, data: null }
    default:
      return state
  }
}

// useFetch(fetcher, deps): runs fetcher(signal) whenever deps change.
// Every component that calls it gets its own state.
export function useFetch(fetcher, deps) {
  const [state, dispatch] = useReducer(fetchReducer, initialState)

  useEffect(() => {
    const controller = new AbortController()
    dispatch({ type: 'FETCH_START' })

    fetcher(controller.signal)
      .then((data) => dispatch({ type: 'FETCH_SUCCESS', payload: data }))
      .catch((error) => {
        if (error.name === 'AbortError') return // cancelled on purpose
        dispatch({ type: 'FETCH_ERROR', payload: error })
      })

    // cancel the request when the inputs change or the component unmounts
    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return state
}

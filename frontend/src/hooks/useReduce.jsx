import React,{useReducer} from 'react'

export default function useReduce() {

    const initialState = {}

    const reducer = (state, action)=>{
        switch (action.type) {
            case 'answer':
                return {
                    ...state,
                    [action.questionId]: action.payload
                }
            default:
                return state
        }
    }
    const [state, dispatch] = useReducer(reducer, initialState)

  return {state, dispatch}
}

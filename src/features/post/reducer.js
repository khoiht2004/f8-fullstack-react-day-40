import { SET_POST } from "./consts";

const initState = {
    posts: [],
}

export default function reducer(state = initState, action) {
    switch (action.type) {
        case SET_POST:
            return {
                ...state,
                posts: action.payload,
            }
        default:
            return state;
    }
} 
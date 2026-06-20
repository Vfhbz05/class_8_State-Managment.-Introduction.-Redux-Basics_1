import {WIN_PATTERNS, ACTION_TYPES} from './constants'
export const initialState = {
	field: ['', '', '', '', '', '', '', '', ''],
	currentPlayer: 'X',
	isGameEnded: false,
	isDraw: false
};

const checkWinner = (field) => {
	for (const pattern of WIN_PATTERNS) {
		const [a,b,c] = pattern;
		if(field[a] && field[a] === field[b] && field[a] === field[c]){
			return field[a];
		}
	}
	return null;
}

export const appReducer = (state = initialState, {type, payload} ) => {
		switch(type){

			case ACTION_TYPES.MAKE_MOVE: {
				const index = payload;
				if(state.isGameEnded || state.field[index]){
					return state;
				}

				const newField = [...state.field];
				newField[index] = state.currentPlayer;

				const winner = checkWinner(newField);
				const hasEmptyCells = newField.includes('');
				const nextState = {
						...state,
						field: newField,
						isGameEnded: !!winner || !hasEmptyCells,
						isDraw: !winner && !hasEmptyCells,
						currentPlayer: winner || !hasEmptyCells 
						? state.currentPlayer 
						: (state.currentPlayer === 'X' ? 'O' : 'X')
					};
					return nextState;
			}

			case ACTION_TYPES.RESTART_GAME: {
				return initialState;
			}
			
			default: return state;
		}
	}



import { useState, useEffect } from 'react';
import { Field } from './components/Field';
import { Information } from './components/Information';
import { AppLayout } from './components/AppLayout';
import { store } from './store';
 
function App() {
 const [state, setState] = useState(store.getState);
 
 useEffect(()=>{
	const unsubscribe = store.subscribe(()=>{
		setState(store.getState());
	});
	return () => unsubscribe();
 },[]);

	const WIN_PATTERNS = [
		[0, 1, 2], [3, 4, 5], [6, 7, 8], // Варианты побед по горизонтали
		[0, 3, 6], [1, 4, 7], [2, 5, 8], // Варианты побед по вертикали
		[0, 4, 8], [2, 4, 6] // Варианты побед по диагонали
		];

		const getWinner = (field) => {
			for (const combination of WIN_PATTERNS){
				const [a, b, c] = combination;
				if (field[a] && field[a] === field[b] && field[a] === field[c]){
					return field[a];
				};
			};
			return null
		};
		
		const getDraw = (field) => {
			
			const isCellFull = field.every((cell)=>{return cell !== ''});
			
			const winner = getWinner(field);
			const hasWinner = winner !== null;
			return isCellFull && !hasWinner;
		}

		const onClickToCell = (index) => {
			const currentState = store.getState();

			if(currentState.field[index] !== '' || currentState.isGameEnded){
				return;
			}

			const newField = [...currentState.field];
			newField[index] = currentState.currentPlayer;

			const winner = getWinner(newField);
			const isDrawResult = getDraw(newField);

			store.dispatch({type: 'SET_FIELD', payload: newField});

			if(winner) {
				store.dispatch({type: 'SET_GAME_ENDED', payload: true});
			} else if (isDrawResult){
				store.dispatch({type: 'SET_DRAW', payload: true});
				store.dispatch({type: 'SET_IS_GAME_ENDED', payload: true});
			} else {
				store.dispatch({type:'SET_CURRENT_PLAYER', payload: currentState.currentPlayer === 'X'? 'O': 'X'})
			}
			};

		const onClickRestart = () => {
			store.dispatch({type:'RESTART_GAME'});
		}

 return(
  <div>
	<AppLayout information = {
		<Information currentPlayer={state.currentPlayer} isGameEnded={state.isGameEnded} isDraw={state.isDraw}/>
		}
		field = {<Field field = {state.field} onClickToCell = {onClickToCell}/>
		}
		onClickRestart = {onClickRestart}/>
  </div>
 );
};
export default App;

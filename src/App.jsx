import { Field } from './components/Field';
import { Information } from './components/Information';
import { AppLayout } from './components/AppLayout';
import { store } from './store';
import { ACTION_TYPES } from './constants';
import { useEffect, useState } from 'react';
 
function App() {
	const [state, setState] = useState(store.getState());

	useEffect(()=> {
		const unsubscribe = store.subscribe(() => {
			setState(store.getState());
		});
		return () => unsubscribe(); 
	}, []);

	const onClickRestart = () => {
		store.dispatch({type:ACTION_TYPES.RESTART_GAME});
	}

 return(
  <div>
	<AppLayout state = {state} onClickRestart = {onClickRestart}/>
  </div>
 );
};
export default App;

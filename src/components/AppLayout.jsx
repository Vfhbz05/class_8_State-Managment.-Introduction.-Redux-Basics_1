import PropTypes from 'prop-types';
import { Information } from './Information';
import { Field } from './Field';
import styles from './App.module.css';

export const AppLayout = ({state, onClickRestart}) =>{
	return(
		<div className = {styles.game}>
			<h1 className= {styles.title}>Крестики-нолики</h1>
			<div className = {styles.container}>
				<Information state = {state}/>
				<Field state = {state}/>
				<button 
					className= {styles.restartBtn} 
					onClick = {onClickRestart}
				>
					Начать заново
				</button>
			</div>
		</div>
	);
};

AppLayout.propTypes = {
	information: PropTypes.node,
	field: PropTypes.node,
	onClickRestart: PropTypes.func,
}

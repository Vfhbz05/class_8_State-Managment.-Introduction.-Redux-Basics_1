import { InformationLayout } from './InformationLayout';
import PropTypes from 'prop-types';

export const Information  = ({state}) => {

	const {currentPlayer, isGameEnded, isDraw} = state;

	let status = `Ходит ${currentPlayer}`;

	if (isDraw){
		status = 'Ничья';
	} else if (isGameEnded){
		status = `Победил ${currentPlayer}`;
	};

	return (
		<InformationLayout status = {status} currentPlayer ={currentPlayer}/>
	)
};

Information.PropTypes = {
currentPlayer: PropTypes.string,
isGameEnded: PropTypes.bool,
isDraw: PropTypes.bool,
}

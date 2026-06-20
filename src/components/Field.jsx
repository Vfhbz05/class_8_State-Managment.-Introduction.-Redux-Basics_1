import PropTypes from 'prop-types';
import { store } from '../store';
import { FieldLayout } from './FieldLayout';
import { ACTION_TYPES } from '../constants';

export const Field = ({state}) =>{

	const { field } = state;

	const onClickToCell = (index) => {
		store.dispatch({
			type: ACTION_TYPES.MAKE_MOVE,
			payload: index,
		});
	};

	return (
		<FieldLayout field = {field} onClickToCell= {onClickToCell}/>
	)
}


import { IMaskInput } from 'react-imask';
import {FieldWrapper} from "./FieldWrapper.jsx";

export const InputField = ({ label, error, type = "text", mask, onAccept, ...props }) => {
    const cls = `${props.className || ''} ${error ? 'input-error' : ''}`;

    return (
        <FieldWrapper label={label} id={props.id} error={error}>
            {mask
                ? <IMaskInput {...props} type={type} mask={mask} onAccept={onAccept} className={cls} />
                : <input {...props} type={type} className={cls} />}
        </FieldWrapper>
    );
};
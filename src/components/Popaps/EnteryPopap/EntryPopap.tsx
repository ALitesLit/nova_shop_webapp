import { useForm } from "react-hook-form";

import Popap from "../Popap";

import "./style.scss";


const EntryPopap = ({ popap, setPopap, onSubmit, label, onRequired, submitText }: { popap: boolean, setPopap: Function, onSubmit: Function, label: string, onRequired: boolean, submitText: string | null }) => {
    const {
        register,
        formState: { errors },
        handleSubmit
    } = useForm();
    
    
    return (
        <Popap
            popap={popap}
            setPopap={setPopap}
        >
            <form onSubmit={handleSubmit(onSubmit as any)} className="entry__popap">
                <div className="entry__popap-element">
                    <label htmlFor="input-entry-popap">{ label }</label>

                    <input 
                        type="text" 
                        id="input-entry-popap" 
                        {...register("entry", { required: { value: onRequired, message: "Поле обязательно для заполнения" } })} 
                    />
                <button className="entry__popap-submit">{ submitText ? submitText : "ОТПРАВИТЬ" }</button>
                </div>


            </form> 
        </Popap>
    )
}


export default EntryPopap;
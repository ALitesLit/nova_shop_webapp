import { useCallback, useEffect, useState } from "react";

import favouriteActive from "../../assets/svg/favourite-active.svg";
import favourite from "../../assets/svg/favourite-black.svg";

import { addFavourite, isFavourite } from "../../service/api/cards";

import "./style.scss";
import { AxiosError } from "axios";


const FavoriteButton = ({ idCard }: { idCard: string }) => {
    const [ active, setActive ] = useState<boolean>(false);


    const handleFavourite = useCallback(
        async () => {
            try {
                const data = await addFavourite(idCard);
                setActive(data);
            } catch (error: any) {
                switch (error.status) {
                    case (404):
                        alert("Карточка не найдена");
                        break;

                    default:
                        alert("Не удалось добавить в избранное");
                        break;
                }
            }
        }, []
    );


    const fetchFavourite = useCallback(
        async () => {
            try {
                const data = await isFavourite(idCard);
                setActive(data);
            } catch (err) {
                console.log(err);
            }
        }, []
    );


    useEffect(
        () => {
            fetchFavourite()
        }, []
    );


    return (
        <button onClick={handleFavourite} className = "favourite-btn" style={{
            backgroundImage: `url(${active ? favouriteActive : favourite})`
        }} />
    )
}


export default FavoriteButton;
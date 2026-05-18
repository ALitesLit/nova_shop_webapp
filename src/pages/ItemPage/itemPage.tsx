import { useParams } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";

import Footer from "../../components/Footer/footer";
import SellerLinkPopap from "../../components/Popaps/SellerPopaps/Link/SellerLinkPopap";
import { fetchCard } from "../../service/api/cards";

import favourite from "../../assets/svg/favourite-black.svg";
import show from "../../assets/svg/show-descr.svg";
import hide from "../../assets/svg/hide-descr.svg";

import "./style.scss";


const ItemPage = () => {
    const [card, setCard] = useState<any>();
    const [fullText, setFullText] = useState(false);
    const [modeGroup, setModeGroup] = useState("description");
    const [linkPopap, showLinkPopap] = useState(false);

    const { itemId } = useParams<string>();


    const fetchInfoCard = useCallback(
        async () => {
            const data = await fetchCard(itemId as string);
            setCard(data);
        }, [ itemId ]
    )


    useEffect(
        () => {
            fetchInfoCard();
        }, []
    )


    return (
        <>
            <main className="item__page-main">
                <section className="item__page-img-content">
                    <div className = "item__page-top">
                        <div className = "top">
                            {
                                card?.lastPrice && (
                                    <div className = "top-discont">
                                        Скидка
                                    </div>
                                )
                            }

                            {
                                card?.insideSite && (
                                    <div className = "top-inside">
                                        Сторонний
                                    </div>
                                )
                            }

                            {
                                card?.vip && (
                                    <div className = "top-vip">
                                        VIP
                                    </div>
                                )
                            }
                        </div>

                        <div className="top-right">
                            <button className = "favourite-btn" style={{
                                backgroundImage: `url(${favourite})`
                            }} />
                        </div>
                    </div>

                    <div className="item__page-img" style={{
                            backgroundImage: "url('https://avatars.mds.yandex.net/get-mpic/5194541/img_id1161120101040584003.jpeg/orig')"
                        }} />
                </section>


                <section className = "button__group">
                        <button>Где купить?</button>
                        <button onClick={
                            () => showLinkPopap(true)
                        }>Как связаться?</button>
                        <button onClick={
                            () => window.location.href = `/seller/${card?.author}`
                        }>Каталог</button>
                </section>


                <section className="info__card-info">
                    <div className="info__card-prices">
                        <p className={`info__card-price ${card?.vip && "red"}`}>{card?.price === 0 ? 'Бесплатно' : `${new Intl.NumberFormat("RU").format(card?.price)} ₽`}</p>
                        
                        {card?.lastPrice && <p className="info__card-last-price">{new Intl.NumberFormat("RU").format(card?.lastPrice)}</p>}
                    </div>


                    <div className="info__card-name">
                        <p>{card?.name}</p>
                        <p className = "nova_vetrina">Nova Shop - ветрина, показывающая что тебе нужно и где это можно купить</p>
                    </div>
                </section>


                <section className="item__page-button-group">
                    <button className={`${modeGroup === "description" && "active"}`} onClick={() => setModeGroup("description")}>Описание</button>
                    <button className={`${modeGroup === "specifications" && "active"}`} onClick={() => setModeGroup("specifications")}>Характеристики</button>
                </section>

                {
                    modeGroup === "description" ? (
                        <section className="item__page-description">
                            <div className="kak_nazvat_tebya">
                                <p style={{
                                    height: `${fullText ? "100%" : "105px"}`
                                }} className={`${!fullText && "paragraph"}`}>{card?.description}</p>
                            </div>
                        
                            <button onClick={() => setFullText(!fullText)}>{fullText ? "Свернуть описание" : "Развернуть описание"}<img src={fullText ? hide : show} alt="show"></img></button>
                        </section>
                    ) : (
                        <section>
                            <p>Мне в падлу их делать</p>
                        </section>
                    )
                }

                <SellerLinkPopap 
                    popap={linkPopap}
                    setPopap={showLinkPopap}
                    sellerId={card?.author}
                />
            </main>

            <Footer />
        </>
    )
}

export default ItemPage;
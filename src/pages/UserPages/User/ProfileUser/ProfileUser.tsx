import { useCallback, useEffect, useState } from "react";

import phone from "../../../../assets/img/phone.png";
import mail from "../../../../assets/img/mail.png";

import Footer from "../../../../components/Footer/footer";
import EntryPopap from "../../../../components/Popaps/EnteryPopap/EntryPopap";
import { getAuthUser } from "../../../../service/api/user";

import "../../profile.scss";


const ProfileUser = () => {
    const [ authUser, setAuthUser ] = useState<any>();
    const [ namePopap, showNamePopap ] = useState<boolean>(false);


    const fetchAuthUser = useCallback(
        async () => {
            try {
                const data = await getAuthUser();

                setAuthUser(data);
            } catch (error) {
                console.log(error);
            }
        }, []
    )


    useEffect(
        () => {
            fetchAuthUser();
        }, []
    )


    return (
        <>
            <main>
                <section className="info__profile">
                    <div className="user_profile-info">
                        <div className="info__profile-left">
                            <div className="info__profile-img" style={{
                                backgroundImage: "url('https://avatars.mds.yandex.net/get-yapic/65952/aVBlaUx3bI2E3ufcKt8uNIlrx0-1/islands-retina-middle')"
                            }} />
                        </div>
                        
                        <div className="info__profile-right">
                            <h3>{authUser?.name}</h3>

                            <a href={`tel:${authUser?.phone}`}><p>{authUser?.phone} <img src={phone} /></p></a>
                            <a href={`mailto:${authUser?.email}`}><p>{authUser?.email} <img src={mail} /></p></a>
                        </div>
                    </div>
                </section>

                <section className="info__profile profile_navigation">
                    <ul>
                        <li onClick={() => showNamePopap(true)}>Изменить имя</li>
                        <li>Изменить почту</li>
                        <li>Изменить номер телефона</li>
                        <li>Изменить город</li>
                        <li>Стать продавцом</li>
                        <li className="red">Удалить аккаунт</li>
                    </ul>
                </section>
            </main>

            <EntryPopap popap={namePopap} setPopap={showNamePopap} label="Имя" onSubmit={() => "void"} />

            <Footer />
        </>
    )
}


export default ProfileUser;
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { initData } from "@telegram-apps/sdk";
import { useDispatch, useSelector } from "react-redux";
import { useCallback, useEffect } from "react";

import Main from "./pages/Main/Main";
import BannerHelp from "./pages/help/banner/banner";
import Search from "./pages/Search/Search";
import ItemPage from "./pages/ItemPage/itemPage";
import SellerPage from "./pages/UserPages/Seller/Profile/sellerPage";
import NovaProduct from "./pages/help/nova/NovaPage";
import NotFound from "./pages/Errors/NotFound/NotFound";
import ProfileUser from "./pages/UserPages/User/ProfileUser/ProfileUser";
import Favorite from "./pages/UserPages/User/Favorite/Favorite";

import { changeUserData, changeUserId } from "./store/slices/dataSlice";
import { DispatchType, RootState } from "./store/store";
import { authUser } from "./service/api/user";


function App() {
  const dispatch = useDispatch<DispatchType>();

  const user = useSelector((state: RootState) => state.data);


  const autorizeUser = useCallback(
    async ( initData: any ) => {
      try {
        const data = await authUser({
          id: `${user.userId}`,
          name: user?.userData?.fist_name,
          idTelegramm: `${user.userId}`,
          initData: initData
        });

        if ( data ) {
          sessionStorage.setItem("authUser", JSON.stringify(data));
        }
      } catch (error) {
        alert("Не удалось авторизовать пользователя :(")
      }
    }, [ user, initData ]
  )
  

  useEffect(
    () => {
      initData.restore();
      const userData = initData.user();
      console.log(initData.user())

      dispatch(changeUserId(userData?.id));
      dispatch(changeUserData(userData));
    }, [ initData ]
  );
  

  useEffect(
    () => {
      initData.restore();

      if (!sessionStorage.getItem("authUser") && user && user.userData && user.userId) {
        autorizeUser( initData.user() );
      }
    }, [ user, sessionStorage ]
  );


  return (
    <Router>
      <Routes>
        <Route path="*" element = {<NotFound />} />
        <Route path = "/" element = {<Main />} />
        <Route path = "/:itemId" element = {<ItemPage />} />

        <Route path = "/search/:value?sort=:sort" element = {<Search />} />
        <Route path = "/search/:value" element = {<Search />} />
        <Route path = "/search" element = {<Search />} />
        
        <Route path = "/banner" element = {<BannerHelp />} />
        <Route path="/nova" element = {<NovaProduct />} />

        <Route path = "/seller/:seller" element = {<SellerPage />} />

        <Route path="/profile" element={<ProfileUser />} />
        <Route path="/favorite" element={<Favorite />} />
      </Routes>
    </Router>
  );
}

export default App;
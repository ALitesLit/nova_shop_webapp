const getSort = (sort: number): string => {
    switch (sort) {
        case 1:
            return "дороже";

        case 2:
            return "новее";

        default:
            return "дешевле";
    }
}


export default getSort;
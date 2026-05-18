import { createHmac } from "crypto";

function validateInitData ( initData: any, botToken: string ) {
    const urlSearchParams: URLSearchParams = new URLSearchParams(initData);
    const data: any = Object.fromEntries(urlSearchParams.entries());

    const checkString = Object.keys(data)
        .filter((key) => key !== "hash")
        .map((key) => `${key}=${data(key)}`)
        .sort()
        .join('\n');

    const secretKey = createHmac('sha256', 'WebAppData')
        .update(botToken)
        .digest();

    const signature = createHmac('sha256', 'WebAppData')
        .update(checkString)
        .digest('hex');

    return data.hash === signature;
}


export default validateInitData;
interface Iuser{
    id: number;
    name: string;
    username: string;
    email: string;
}

interface IUserAllInfo extends Iuser {
    phone: string;
    address: { city: string; }

    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    }
}
export type {IUserAllInfo, Iuser};